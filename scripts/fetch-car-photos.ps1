<#
.SYNOPSIS
  Downloads, resizes (max 960px width), and optimizes (<= 145 KB JPEG)
  exterior photos for all 57 vehicles in AUTO IMPORT KZ from Wikimedia Commons,
  and generates img/cars/CREDITS.md + scripts/credits-manifest.json.
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$CarsDir     = Join-Path $ProjectRoot 'img\cars'
$CreditsPath = Join-Path $CarsDir 'CREDITS.md'
$ManifestPath = Join-Path $PSScriptRoot 'credits-manifest.json'

if (-not (Test-Path $CarsDir)) {
  New-Item -ItemType Directory -Path $CarsDir -Force | Out-Null
}

$UserAgent = 'AutoImportKZCatalogBuilder/1.0 (https://auto-import-kz.local; info@tamozhnya-kz.kz)'
$MaxWidth  = 960
$MaxBytes  = 145000

$JpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' } |
  Select-Object -First 1

function Clean-HtmlText {
  param([string]$Html)
  if ([string]::IsNullOrWhiteSpace($Html)) { return 'Wikimedia Commons contributor' }
  $text = [System.Text.RegularExpressions.Regex]::Replace($Html, '<[^>]+>', ' ')
  $text = [System.Net.WebUtility]::HtmlDecode($text)
  $text = [System.Text.RegularExpressions.Regex]::Replace($text, '\s+', ' ').Trim()
  $text = $text -replace '\|', '/'
  if ($text.Length -gt 80) { $text = $text.Substring(0, 77).Trim() + '...' }
  if ([string]::IsNullOrWhiteSpace($text)) { return 'Wikimedia Commons contributor' }
  return $text
}

function Invoke-WithRetry {
  param(
    [scriptblock]$Action,
    [int]$MaxAttempts = 3
  )
  for ($attempt = 1; $attempt -le $MaxAttempts; $attempt++) {
    try {
      return & $Action
    } catch {
      if ($attempt -eq $MaxAttempts) { throw }
      Start-Sleep -Seconds (2 * $attempt)
    }
  }
}

function Find-WikimediaCandidate {
  param([string[]]$Queries)

  $badTitlePattern = '(?i)(interior|cockpit|dashboard|steering|logo|emblem|badge|engine|motor|rear|back|heck|rückansicht|tail|trunk|wheel|rim|wheelhub|headlight|taillight|seat|pedal|console|buttons)'
  $okLicensePattern = '(?i)^(CC0|CC[- ]BY|Public domain|PD|Attribution|GFDL)'
  $badLicensePattern = '(?i)(NC|ND|Fair use|Non-free)'

  foreach ($q in $Queries) {
    $encoded = [uri]::EscapeDataString("$q jpg")
    $apiUrl = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$encoded&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=$MaxWidth&format=json"
    $resp = Invoke-WithRetry {
      Invoke-RestMethod -Uri $apiUrl -Headers @{ 'User-Agent' = $UserAgent } -TimeoutSec 20
    }
    if (-not $resp -or -not ($resp.PSObject.Properties.Name -contains 'query') -or -not $resp.query.pages) {
      continue
    }

    $candidates = @()
    foreach ($prop in $resp.query.pages.PSObject.Properties) {
      $page = $prop.Value
      if (-not $page.imageinfo -or $page.imageinfo.Count -eq 0) { continue }
      $info = $page.imageinfo[0]
      if ($info.mime -ne 'image/jpeg') { continue }
      if ([int]$info.width -lt 600 -or [int]$info.width -le [int]$info.height) { continue }
      if ($page.title -match $badTitlePattern) { continue }

      $license = ''
      if ($info.extmetadata -and $info.extmetadata.LicenseShortName) {
        $license = [string]$info.extmetadata.LicenseShortName.value
      }
      if (-not ($license -match $okLicensePattern) -or ($license -match $badLicensePattern)) { continue }

      $author = 'Wikimedia Commons contributor'
      if ($info.extmetadata -and $info.extmetadata.Artist) {
        $author = Clean-HtmlText ([string]$info.extmetadata.Artist.value)
      }

      $downloadUrl = if ($info.thumburl) { [string]$info.thumburl } else { [string]$info.url }
      $sourcePage = if ($info.descriptionurl) { [string]$info.descriptionurl } else { "https://commons.wikimedia.org/wiki/" + [uri]::EscapeDataString($page.title) }

      $score = 0
      if ($page.title -match '(?i)(front|3/4|quarter|img|00)') { $score += 5 }
      if ($info.width -ge 1200) { $score += 2 }
      $candidates += [pscustomobject]@{
        Title       = [string]$page.title
        DownloadUrl = $downloadUrl
        SourceUrl   = $sourcePage
        Author      = $author
        License     = $license
        Score       = $score
        Index       = [int]($page.index)
      }
    }

    if ($candidates.Count -gt 0) {
      return ($candidates | Sort-Object -Property @{Expression='Score';Descending=$true}, @{Expression='Index';Descending=$false} | Select-Object -First 1)
    }
  }
  return $null
}

function Save-OptimizedJpeg {
  param(
    [byte[]]$RawBytes,
    [string]$OutPath
  )

  $inStream = New-Object System.IO.MemoryStream(,$RawBytes)
  $srcImg = $null
  $bmp = $null
  $gfx = $null
  try {
    $srcImg = [System.Drawing.Image]::FromStream($inStream)
    $targetW = $srcImg.Width
    $targetH = $srcImg.Height
    if ($targetW -gt $MaxWidth) {
      $ratio = $MaxWidth / [double]$targetW
      $targetW = $MaxWidth
      $targetH = [int][Math]::Round($srcImg.Height * $ratio)
    }

    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
    $bmp.SetResolution(72, 72)
    $gfx = [System.Drawing.Graphics]::FromImage($bmp)
    $gfx.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $gfx.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $gfx.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $gfx.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $gfx.DrawImage($srcImg, 0, 0, $targetW, $targetH)

    $qualities = @(78, 70, 62, 54, 46, 38)
    $savedBytes = 0
    foreach ($q in $qualities) {
      $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
      $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$q)
      $ms = New-Object System.IO.MemoryStream
      try {
        $bmp.Save($ms, $JpegCodec, $ep)
        $arr = $ms.ToArray()
        if ($arr.Length -le $MaxBytes -or $q -eq $qualities[-1]) {
          [System.IO.File]::WriteAllBytes($OutPath, $arr)
          $savedBytes = $arr.Length
          break
        }
      } finally {
        $ep.Dispose()
        $ms.Dispose()
      }
    }
    return [pscustomobject]@{ Width = $targetW; Height = $targetH; Bytes = $savedBytes }
  } finally {
    if ($gfx) { $gfx.Dispose() }
    if ($bmp) { $bmp.Dispose() }
    if ($srcImg) { $srcImg.Dispose() }
    $inStream.Dispose()
  }
}

$Cars = @(
  @{ id='toyota-camry-25';     brand='Toyota';        model='Camry XV70 2.5';           body='sedan';     queries=@('Toyota Camry XV70 front','Toyota Camry XV70') }
  @{ id='toyota-camry-hybrid'; brand='Toyota';        model='Camry Hybrid 2.5';         body='sedan';     queries=@('Toyota Camry Hybrid XV70 front','Toyota Camry XV70 Hybrid') }
  @{ id='toyota-rav4-20';      brand='Toyota';        model='RAV4 2.0 AWD';             body='suv';       queries=@('Toyota RAV4 XA50 front','Toyota RAV4 XA50') }
  @{ id='toyota-lc-prado-27';  brand='Toyota';        model='Land Cruiser Prado 2.7';   body='suv';       queries=@('Toyota Land Cruiser Prado J150 front','Toyota Land Cruiser Prado 150') }
  @{ id='toyota-lc300-35';     brand='Toyota';        model='Land Cruiser 300 3.5T';    body='suv';       queries=@('Toyota Land Cruiser 300 front','Toyota Land Cruiser J300') }
  @{ id='toyota-corolla-18h';  brand='Toyota';        model='Corolla 1.8 Hybrid';       body='sedan';     queries=@('Toyota Corolla E210 sedan Hybrid front','Toyota Corolla E210 sedan') }
  @{ id='toyota-hilux-28d';    brand='Toyota';        model='Hilux 2.8D';               body='pickup';    queries=@('Toyota Hilux AN120 front','Toyota Hilux 2021') }
  @{ id='toyota-alphard-25h';  brand='Toyota';        model='Alphard 2.5 Hybrid';       body='van';       queries=@('Toyota Alphard AH30 front','Toyota Alphard Hybrid') }
  @{ id='lexus-es250';         brand='Lexus';         model='ES 250';                   body='sedan';     queries=@('Lexus ES 250 XZ10 front','Lexus ES XZ10') }
  @{ id='lexus-rx350';         brand='Lexus';         model='RX 350';                   body='suv';       queries=@('Lexus RX 350 AL20 front','Lexus RX AL20') }
  @{ id='lexus-nx350h';        brand='Lexus';         model='NX 350h';                  body='suv';       queries=@('Lexus NX 350h AZ20 front','Lexus NX AZ20') }
  @{ id='lexus-lx600';         brand='Lexus';         model='LX 600';                   body='suv';       queries=@('Lexus LX 600 J310 front','Lexus LX 600') }
  @{ id='hyundai-elantra-16';  brand='Hyundai';       model='Elantra 1.6';              body='sedan';     queries=@('Hyundai Elantra CN7 front','Hyundai Elantra CN7') }
  @{ id='hyundai-sonata-20';   brand='Hyundai';       model='Sonata 2.0';               body='sedan';     queries=@('Hyundai Sonata DN8 front','Hyundai Sonata DN8') }
  @{ id='hyundai-tucson-20';   brand='Hyundai';       model='Tucson 2.0';               body='suv';       queries=@('Hyundai Tucson NX4 front','Hyundai Tucson NX4') }
  @{ id='hyundai-santafe-22d'; brand='Hyundai';       model='Santa Fe 2.2 CRDi';        body='suv';       queries=@('Hyundai Santa Fe TM facelift front','Hyundai Santa Fe TM') }
  @{ id='hyundai-palisade-22d';brand='Hyundai';       model='Palisade 2.2D';            body='suv';       queries=@('Hyundai Palisade LX2 front','Hyundai Palisade') }
  @{ id='hyundai-staria-22d';  brand='Hyundai';       model='Staria 2.2 CRDi';          body='van';       queries=@('Hyundai Staria front','Hyundai Staria') }
  @{ id='kia-k5-20';           brand='Kia';           model='K5 2.0';                   body='sedan';     queries=@('Kia K5 DL3 front','Kia K5 DL3') }
  @{ id='kia-sportage-20';     brand='Kia';           model='Sportage 2.0';             body='suv';       queries=@('Kia Sportage NQ5 front','Kia Sportage NQ5') }
  @{ id='kia-sorento-22d';     brand='Kia';           model='Sorento 2.2 CRDi';         body='suv';       queries=@('Kia Sorento MQ4 front','Kia Sorento MQ4') }
  @{ id='kia-carnival-22d';    brand='Kia';           model='Carnival 2.2D';            body='van';       queries=@('Kia Carnival KA4 front','Kia Carnival KA4') }
  @{ id='bmw-320i';            brand='BMW';           model='320i G20';                 body='sedan';     queries=@('BMW G20 320i front','BMW G20 sedan') }
  @{ id='bmw-520d';            brand='BMW';           model='520d G30';                 body='sedan';     queries=@('BMW G30 520d front','BMW G30 sedan') }
  @{ id='bmw-x5-30d';          brand='BMW';           model='X5 xDrive30d';             body='suv';       queries=@('BMW G05 X5 front','BMW G05') }
  @{ id='bmw-m5-f90';          brand='BMW';           model='M5 Competition F90';       body='sedan';     queries=@('BMW F90 M5 Competition front','BMW M5 F90') }
  @{ id='mb-e200';             brand='Mercedes-Benz'; model='E 200 W213';               body='sedan';     queries=@('Mercedes-Benz W213 E 200 front','Mercedes-Benz W213 sedan') }
  @{ id='mb-gle350d';          brand='Mercedes-Benz'; model='GLE 350 d';                body='suv';       queries=@('Mercedes-Benz V167 GLE front','Mercedes-Benz V167') }
  @{ id='mb-g63';              brand='Mercedes-Benz'; model='AMG G 63';                 body='suv';       queries=@('Mercedes-AMG G 63 W463 front','Mercedes-AMG G 63') }
  @{ id='audi-a6-40';          brand='Audi';          model='A6 40 TFSI';               body='sedan';     queries=@('Audi A6 C8 sedan front','Audi A6 C8') }
  @{ id='audi-q7-45tdi';       brand='Audi';          model='Q7 45 TDI';                body='suv';       queries=@('Audi Q7 4M facelift front','Audi Q7 4M') }
  @{ id='audi-a4-avant';       brand='Audi';          model='A4 Avant 35 TDI';          body='wagon';     queries=@('Audi A4 Avant B9 facelift front','Audi A4 Avant B9') }
  @{ id='porsche-cayenne';     brand='Porsche';       model='Cayenne 3.0';              body='suv';       queries=@('Porsche Cayenne PO536 front','Porsche Cayenne E3') }
  @{ id='porsche-911';         brand='Porsche';       model='911 Carrera 3.0';          body='coupe';     queries=@('Porsche 992 Carrera front','Porsche 992') }
  @{ id='tesla-model3';        brand='Tesla';         model='Model 3 Long Range';       body='sedan';     queries=@('Tesla Model 3 front','Tesla Model 3') }
  @{ id='tesla-modely';        brand='Tesla';         model='Model Y Performance';      body='suv';       queries=@('Tesla Model Y front','Tesla Model Y') }
  @{ id='byd-song-plus';       brand='BYD';           model='Song Plus EV';             body='suv';       queries=@('BYD Song Plus EV front','BYD Song Plus') }
  @{ id='byd-han-ev';          brand='BYD';           model='Han EV AWD';               body='sedan';     queries=@('BYD Han EV front','BYD Han') }
  @{ id='zeekr-001';           brand='Zeekr';         model='001 You 100 kWh';          body='hatchback'; queries=@('Zeekr 001 front','Zeekr 001') }
  @{ id='zeekr-009';           brand='Zeekr';         model='009 WE';                   body='van';       queries=@('Zeekr 009 front','Zeekr 009') }
  @{ id='liauto-l7';           brand='Li Auto';       model='L7 Max (EREV)';            body='suv';       queries=@('Li Auto L7 front','Li Auto L7') }
  @{ id='liauto-l9';           brand='Li Auto';       model='L9 Ultra (EREV)';          body='suv';       queries=@('Li Auto L9 front','Li L9') }
  @{ id='geely-monjaro';       brand='Geely';         model='Monjaro 2.0T AWD';         body='suv';       queries=@('Geely Xingyue L front','Geely Monjaro') }
  @{ id='chery-tiggo8';        brand='Chery';         model='Tiggo 8 Pro Max 2.0T';     body='suv';       queries=@('Chery Tiggo 8 Pro front','Chery Tiggo 8 Pro') }
  @{ id='haval-dargo';         brand='Haval';         model='Dargo 2.0T AWD';           body='suv';       queries=@('Haval Dargo front','Haval Big Dog') }
  @{ id='honda-crv-15';        brand='Honda';         model='CR-V 1.5 Turbo';           body='suv';       queries=@('Honda CR-V RW front','Honda CR-V fifth generation') }
  @{ id='nissan-xtrail';       brand='Nissan';        model='X-Trail 2.5';              body='suv';       queries=@('Nissan X-Trail T32 facelift front','Nissan X-Trail T32') }
  @{ id='mazda-cx5';           brand='Mazda';         model='CX-5 2.5 AWD';             body='suv';       queries=@('Mazda CX-5 KF front','Mazda CX-5 KF') }
  @{ id='subaru-outback';      brand='Subaru';        model='Outback 2.5';              body='wagon';     queries=@('2020 Subaru Outback AWD front','Subaru Outback 2020') }
  @{ id='mitsubishi-outlander';brand='Mitsubishi';    model='Outlander 2.5';            body='suv';       queries=@('Mitsubishi Outlander GN front','Mitsubishi Outlander 2022') }
  @{ id='vw-golf-14';          brand='Volkswagen';    model='Golf VIII 1.4 TSI';        body='hatchback'; queries=@('Volkswagen Golf VIII front','Volkswagen Golf VIII') }
  @{ id='ford-f150';           brand='Ford';          model='F-150 3.5 EcoBoost';       body='pickup';    queries=@('Ford F-150 fourteenth generation front','Ford F-150 2021') }
  @{ id='chevrolet-malibu';    brand='Chevrolet';     model='Malibu 1.5T';              body='sedan';     queries=@('Chevrolet Malibu ninth generation front','Chevrolet Malibu 2019') }
  @{ id='genesis-gv80';        brand='Genesis';       model='GV80 2.5T AWD';            body='suv';       queries=@('Genesis GV80 front','Genesis GV80') }
  @{ id='landrover-rr';        brand='Land Rover';    model='Range Rover 3.0D';         body='suv';       queries=@('Range Rover L460 front','Range Rover 2022') }
  @{ id='cadillac-escalade';   brand='Cadillac';      model='Escalade 6.2';             body='suv';       queries=@('Cadillac Escalade fifth generation front','Cadillac Escalade 2021') }
  @{ id='infiniti-qx60';       brand='Infiniti';      model='QX60 3.5';                 body='suv';       queries=@('Infiniti QX60 second generation front','Infiniti QX60') }
)

$Manifest = @()
$CreditLines = @(
  "# Vehicle Catalog Image Credits",
  "",
  "All photographs in `img/cars/` are sourced from **Wikimedia Commons** under open licenses (`CC0`, `CC BY`, `CC BY-SA`, or `Public Domain`), resized to a maximum width of `960 px`, and optimized as JPEG (`< 150 KB`).",
  "",
  "If an image fails to load in the browser, `renderCatalogGrid()` and `openCarModal()` automatically swap to the neutral engineering silhouette SVG in `img/placeholders/<body_type>.svg`.",
  "",
  "| ID | Vehicle | Local File | Author | License | Source |",
  "|---|---|---|---|---|---|"
)

$okCount = 0
$fallbackCount = 0

foreach ($car in $Cars) {
  $outFile = Join-Path $CarsDir ($car.id + '.jpg')
  $relImage = "img/cars/$($car.id).jpg"
  $candidate = Find-WikimediaCandidate -Queries $car.queries

  if ($candidate) {
    try {
      $imgResp = Invoke-WithRetry {
        Invoke-WebRequest -Uri $candidate.DownloadUrl -Headers @{ 'User-Agent' = $UserAgent } -UseBasicParsing -TimeoutSec 25
      }
      $saved = Save-OptimizedJpeg -RawBytes $imgResp.Content -OutPath $outFile
      $okCount++
      Write-Output ("OK   {0,-22} {1}x{2} {3,6} B  [{4}]" -f $car.id, $saved.Width, $saved.Height, $saved.Bytes, $candidate.License)

      $creditText = "Wikimedia Commons · $($candidate.Author) ($($candidate.License))"
      $Manifest += [pscustomobject]@{
        id          = $car.id
        image       = $relImage
        photoCredit = $creditText
        photoUrl    = $candidate.SourceUrl
      }
      $CreditLines += "| ``$($car.id)`` | $($car.brand) $($car.model) | ``$relImage`` | $($candidate.Author) | $($candidate.License) | [Wikimedia Commons]($($candidate.SourceUrl)) |"
      Start-Sleep -Milliseconds 200
      continue
    } catch {
      Write-Warning "Download/optimize failed for $($car.id): $($_.Exception.Message)"
    }
  }

  $fallbackCount++
  $fbPath = "img/placeholders/$($car.body).svg"
  Write-Output ("FALLBACK {0,-18} -> {1}" -f $car.id, $fbPath)
  $Manifest += [pscustomobject]@{
    id          = $car.id
    image       = $fbPath
    photoCredit = "AUTO IMPORT KZ · Engineering Silhouette ($($car.body))"
    photoUrl    = ""
  }
  $CreditLines += "| ``$($car.id)`` | $($car.brand) $($car.model) | ``$fbPath`` | AUTO IMPORT KZ | Internal SVG | — |"
}

[System.IO.File]::WriteAllLines($CreditsPath, $CreditLines, [System.Text.UTF8Encoding]::new($false))
$Manifest | ConvertTo-Json -Depth 4 | Set-Content -Path $ManifestPath -Encoding UTF8

Write-Output "SUMMARY: downloaded=$okCount fallback=$fallbackCount total=$($Cars.Count)"
