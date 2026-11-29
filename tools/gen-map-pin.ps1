# tools/gen-map-pin.ps1 - 生成地图标记点图标（绿色定位针）
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $root 'images'
$size = 96

$bmp = New-Object System.Drawing.Bitmap $size, $size
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.Clear([System.Drawing.Color]::Transparent)

$green = [System.Drawing.Color]::FromArgb(255, 47, 143, 107)
$brush = New-Object System.Drawing.SolidBrush $green

# 定位针：上方圆 + 下方三角
$g.FillEllipse($brush, 16, 8, 64, 64)
$pts = @(
  (New-Object System.Drawing.Point 28, 56),
  (New-Object System.Drawing.Point 48, 92),
  (New-Object System.Drawing.Point 68, 56)
)
$g.FillPolygon($brush, $pts)

# 中心白点
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
$g.FillEllipse($white, 38, 30, 20, 20)

$g.Dispose()
$bmp.Save((Join-Path $dir 'map-pin.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Write-Output 'map-pin.png generated'
