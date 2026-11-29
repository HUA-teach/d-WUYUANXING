Add-Type -AssemblyName System.Drawing

# 使用脚本所在目录推导输出路径，避免中文路径编码问题
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'images\tabbar'
if (-not (Test-Path $out)) { New-Item -ItemType Directory -Force -Path $out | Out-Null }

$colNormal = [System.Drawing.ColorTranslator]::FromHtml('#8A968C')
$colActive = [System.Drawing.ColorTranslator]::FromHtml('#2F8F6B')

function New-Canvas {
  $bmp = New-Object System.Drawing.Bitmap(81, 81)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)
  return @($bmp, $g)
}

function Draw-Home($g, $p) {
  $pts = @(
    (New-Object System.Drawing.Point(13, 39)),
    (New-Object System.Drawing.Point(40, 15)),
    (New-Object System.Drawing.Point(67, 39))
  )
  $g.DrawLines($p, $pts)
  $g.DrawLine($p, 21, 36, 21, 66)
  $g.DrawLine($p, 59, 36, 59, 66)
  $g.DrawLine($p, 21, 66, 59, 66)
  $g.DrawRectangle($p, 34, 50, 12, 16)
}

function Draw-Hot($g, $p) {
  # 火焰（折线近似，避免贝塞尔重载问题）
  $outer = @(
    (New-Object System.Drawing.Point(40, 13)),
    (New-Object System.Drawing.Point(53, 31)),
    (New-Object System.Drawing.Point(62, 42)),
    (New-Object System.Drawing.Point(62, 52)),
    (New-Object System.Drawing.Point(55, 63)),
    (New-Object System.Drawing.Point(40, 68)),
    (New-Object System.Drawing.Point(25, 63)),
    (New-Object System.Drawing.Point(18, 52)),
    (New-Object System.Drawing.Point(20, 41)),
    (New-Object System.Drawing.Point(27, 29)),
    (New-Object System.Drawing.Point(30, 39)),
    (New-Object System.Drawing.Point(35, 42)),
    (New-Object System.Drawing.Point(36, 30)),
    (New-Object System.Drawing.Point(40, 13))
  )
  $g.DrawLines($p, $outer)
  # 内焰
  $inner = @(
    (New-Object System.Drawing.Point(40, 41)),
    (New-Object System.Drawing.Point(49, 51)),
    (New-Object System.Drawing.Point(49, 57)),
    (New-Object System.Drawing.Point(44, 64)),
    (New-Object System.Drawing.Point(36, 64)),
    (New-Object System.Drawing.Point(31, 57)),
    (New-Object System.Drawing.Point(32, 51)),
    (New-Object System.Drawing.Point(40, 41))
  )
  $g.DrawLines($p, $inner)
}

function Draw-Scan($g, $p) {
  # 四角
  $g.DrawLines($p, @((New-Object System.Drawing.Point(14, 30)), (New-Object System.Drawing.Point(14, 14)), (New-Object System.Drawing.Point(30, 14))))
  $g.DrawLines($p, @((New-Object System.Drawing.Point(51, 14)), (New-Object System.Drawing.Point(67, 14)), (New-Object System.Drawing.Point(67, 30))))
  $g.DrawLines($p, @((New-Object System.Drawing.Point(67, 51)), (New-Object System.Drawing.Point(67, 67)), (New-Object System.Drawing.Point(51, 67))))
  $g.DrawLines($p, @((New-Object System.Drawing.Point(30, 67)), (New-Object System.Drawing.Point(14, 67)), (New-Object System.Drawing.Point(14, 51))))
  $g.DrawLine($p, 22, 40, 59, 40)
}

function Draw-Circle($g, $p) {
  # 圆角聊天气泡
  $r = 10
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc(14, 18, 2 * $r, 2 * $r, 180, 90)
  $path.AddArc(67 - 2 * $r, 18, 2 * $r, 2 * $r, 270, 90)
  $path.AddArc(67 - 2 * $r, 54 - 2 * $r, 2 * $r, 2 * $r, 0, 90)
  $path.AddArc(14, 54 - 2 * $r, 2 * $r, 2 * $r, 90, 90)
  $path.CloseFigure()
  $g.DrawPath($p, $path)
  # 气泡尾巴
  $g.DrawLines($p, @((New-Object System.Drawing.Point(26, 54)), (New-Object System.Drawing.Point(24, 68)), (New-Object System.Drawing.Point(38, 54))))
}

function Draw-Mine($g, $p) {
  $g.DrawEllipse($p, 30, 14, 21, 21)
  $g.DrawArc($p, 18, 40, 45, 40, 200, 140)
}

$items = @(
  @{ name = 'home'; draw = 'Draw-Home' },
  @{ name = 'hot'; draw = 'Draw-Hot' },
  @{ name = 'scan'; draw = 'Draw-Scan' },
  @{ name = 'circle'; draw = 'Draw-Circle' },
  @{ name = 'mine'; draw = 'Draw-Mine' }
)

foreach ($it in $items) {
  foreach ($state in @(@{ suffix = ''; color = $colNormal }, @{ suffix = '-active'; color = $colActive })) {
    $canvas = New-Canvas
    $bmp = $canvas[0]
    $g = $canvas[1]
    $pen = New-Object System.Drawing.Pen($state.color, 4)
    $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
    & $it.draw $g $pen
    $file = Join-Path $out ($it.name + $state.suffix + '.png')
    $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
    $pen.Dispose(); $g.Dispose(); $bmp.Dispose()
  }
}

Get-ChildItem $out -Filter *.png | Select-Object Name, Length | Format-Table -AutoSize | Out-String -Width 100
