# tools/localize-images.ps1 - Replace remote image URLs with local /images/real/*.jpg
$root = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding -ArgumentList $false

$wikiMap = @(
  @{ t='Huangling_Village_20231020_11'; f='huangling.jpg' }
  @{ t='1_likeng_wuyuan_jiangxi_2025'; f='likeng.jpg' }
  @{ t='Wuyuan_Jiangwan_20120331-01'; f='jiangwan.jpg' }
  @{ t='Wangkou_Village'; f='moonbay.jpg' }
  @{ t='Baishiya_Karst_Cave'; f='cave.jpg' }
  @{ t='%E5%A9%BA%E6%BA%90%E5%A4%9C%E6%99%AF'; f='night.jpg' }
  @{ t='%E5%A9%BA%E6%BA%90%E5%BA%86%E6%BA%90'; f='qingyuan.jpg' }
  @{ t='Wuyuan_Qinghua_Caihong_Qiao'; f='rainbow.jpg' }
  @{ t='%E5%A9%BA%E6%BA%90%E6%B1%9F%E5%B2%AD'; f='rapeseed.jpg' }
  @{ t='Mount_Sanbai'; f='waterfall.jpg' }
  @{ t='Sixi_Village'; f='sixi.jpg' }
  @{ t='Bed_in_hotel_room_2'; f='hotelroom.jpg' }
  @{ t='Chrysanthemum_tea'; f='chrys.jpg' }
  @{ t='Green_tea_leaves'; f='greentea.jpg' }
  @{ t='Dried_sweet_potato_shreds'; f='sweetpotato.jpg' }
  @{ t='Tote_bag-making'; f='tote.jpg' }
  @{ t='Authentic_Mapo_Tofu'; f='tofu.jpg' }
  @{ t='Hiking_shoes_Lowa'; f='shoes.jpg' }
  @{ t='2008-07-27_Sunglasses'; f='sunglasses.jpg' }
  @{ t='Audi_RS3'; f='sedan.jpg' }
  @{ t='Infiniti_Q30'; f='hatch.jpg' }
  @{ t='Aeroflot_Airbus'; f='plane.jpg' }
  @{ t='Canon_LP-E6NH'; f='battery.jpg' }
)

$picsumMap = @{
  '1027' = 'avatar1.jpg'
  '64'   = 'avatar2.jpg'
  '91'   = 'avatar3.jpg'
  '177'  = 'avatar4.jpg'
  '338'  = 'avatar5.jpg'
  '1080' = 'raincoat.jpg'
}

function Map-Wiki($url) {
  foreach ($m in $wikiMap) {
    if ($url.IndexOf($m.t, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) { return '/images/real/' + $m.f }
  }
  return $null
}

$files = Get-ChildItem -Path (Join-Path $root 'pages'), (Join-Path $root 'data') -Recurse -Include *.js, *.wxml, *.wxss -File
$changed = 0; $unknown = @()

foreach ($f in $files) {
  $text = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $before = $text
  # Wikimedia thumb URLs
  $text = [regex]::Replace($text, 'https://thumb\.wikimedia\.org/[^''"\)\s]+', {
    param($m); $r = Map-Wiki $m.Value; if ($r) { return $r } else { return $m.Value }
  })
  # Picsum placeholder URLs by id
  $text = [regex]::Replace($text, 'https://picsum\.photos/id/(\d+)/\d+/\d+', {
    param($m)
    $id = $m.Groups[1].Value
    if ($picsumMap.ContainsKey($id)) { return '/images/real/' + $picsumMap[$id] }
    if ($unknown -notcontains $id) { $unknown += $id }
    return $m.Value
  })
  if ($text -ne $before) {
    [System.IO.File]::WriteAllText($f.FullName, $text, $utf8)
    $changed++
  }
}

Write-Output ("FILES CHANGED: " + $changed)
Write-Output ("UNKNOWN PICSUM IDS: " + ($unknown -join ','))
# Count any remaining remote image references
$rest = (Get-ChildItem $root -Recurse -Include *.js, *.wxml | Select-String -Pattern 'https://(thumb|picsum|text_to_image)' -SimpleMatch).Count
Write-Output ("REMOTE IMAGE REFS LEFT: " + $rest)
