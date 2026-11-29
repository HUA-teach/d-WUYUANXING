# tools/compress-images.ps1 - Resize and re-encode JPGs to keep package under 2MB
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $root 'images\real'
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

function Save-Jpeg($bmp, $path, $quality) {
  $enc = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
  $bmp.Save($path, $codec, $enc)
}

$totalBefore = (Get-ChildItem $dir -Filter *.jpg | Measure-Object Length -Sum).Sum
foreach ($f in Get-ChildItem $dir -Filter *.jpg) {
  $name = $f.Name
  if ($name -like 'avatar*') { $w = 160; $q = 82 }
  elseif (@('chrys.jpg','greentea.jpg','sweetpotato.jpg','tote.jpg','tofu.jpg','shoes.jpg','sunglasses.jpg','sedan.jpg','hatch.jpg','plane.jpg','battery.jpg','raincoat.jpg') -contains $name) { $w = 420; $q = 78 }
  else { $w = 680; $q = 72 }
  try {
    $img = [System.Drawing.Image]::FromFile($f.FullName)
    $h = [int][math]::Max(1, [math]::Round($img.Height * ($w / $img.Width)))
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, 0, 0, $w, $h)
    $img.Dispose(); $g.Dispose()
    Save-Jpeg $bmp $f.FullName $q
    $bmp.Dispose()
  } catch {
    Write-Output ("SKIP " + $name + " " + $_.Exception.Message)
  }
}
$totalAfter = (Get-ChildItem $dir -Filter *.jpg | Measure-Object Length -Sum).Sum
Write-Output ("BEFORE={0}KB AFTER={1}KB" -f [math]::Round($totalBefore/1KB,1), [math]::Round($totalAfter/1KB,1))
