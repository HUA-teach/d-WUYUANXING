# tools/validate.ps1 - 小程序工程完整性校验
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
$app = Get-Content (Join-Path $root 'app.json') -Raw -Encoding UTF8 | ConvertFrom-Json

$bad = 0

Write-Output '=== 1. pages 四件套检查 ==='
foreach ($p in $app.pages) {
  foreach ($ext in @('json', 'wxml', 'js', 'wxss')) {
    $f = Join-Path $root ($p + '.' + $ext)
    if (-not (Test-Path $f)) {
      Write-Output "[MISSING] $p.$ext"
      $bad++
    }
  }
}

Write-Output '=== 2. JSON 语法检查 ==='
Get-ChildItem -Path $root -Recurse -Filter *.json -File | Where-Object { $_.FullName -notmatch 'node_modules' } | ForEach-Object {
  try {
    Get-Content $_.FullName -Raw -Encoding UTF8 | ConvertFrom-Json | Out-Null
  } catch {
    Write-Output "[BAD JSON] $($_.FullName)"
    $bad++
  }
}

Write-Output '=== 3. tabBar 图标检查 ==='
foreach ($item in $app.tabBar.list) {
  foreach ($icon in @($item.iconPath, $item.selectedIconPath)) {
    $f = Join-Path $root $icon
    if (-not (Test-Path $f)) {
      Write-Output "[MISSING ICON] $icon"
      $bad++
    }
  }
}

Write-Output '=== 4. 路由引用检查 ==='
$registered = @{}
foreach ($p in $app.pages) { $registered['/' + $p] = $true }

$files = Get-ChildItem -Path (Join-Path $root 'pages') -Recurse -Include *.js, *.wxml -File
$routePattern = "/pages/[A-Za-z]+/index"
foreach ($f in $files) {
  $text = Get-Content $f.FullName -Raw -Encoding UTF8
  $matches = [regex]::Matches($text, $routePattern)
  foreach ($m in $matches) {
    if (-not $registered.ContainsKey($m.Value)) {
      Write-Output "[UNREGISTERED ROUTE] $($m.Value) in $($f.Name)"
      $bad++
    }
  }
}

Write-Output '=== 5. JS 语法检查(node --check) ==='
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
  $jsFiles = Get-ChildItem -Path $root -Recurse -Filter *.js -File
  foreach ($f in $jsFiles) {
    $out = & node --check $f.FullName 2>&1
    if ($LASTEXITCODE -ne 0) {
      Write-Output "[BAD JS] $($f.FullName)"
      Write-Output $out
      $bad++
    }
  }
} else {
  Write-Output '[SKIP] node not found'
}

Write-Output "=== TOTAL BAD: $bad ==="
