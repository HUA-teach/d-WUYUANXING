# tools/replace-ai-images.ps1 - Replace unusable generated-image URLs with real photos
# Scenery: real Wuyuan photos from Wikimedia Commons (CC licensed).
$root = Split-Path -Parent $PSScriptRoot

$u = @{
  huangling  = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'
  likeng     = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'
  jiangwan   = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg'
  qingyuan   = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/%E5%A9%BA%E6%BA%90%E5%BA%86%E6%BA%90_%2813374962835%29.jpg/960px-%E5%A9%BA%E6%BA%90%E5%BA%86%E6%BA%90_%2813374962835%29.jpg'
  rainbow    = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Wuyuan_Qinghua_Caihong_Qiao_20120401-15.jpg/960px-Wuyuan_Qinghua_Caihong_Qiao_20120401-15.jpg'
  night      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/%E5%A9%BA%E6%BA%90%E5%A4%9C%E6%99%AF.jpg/960px-%E5%A9%BA%E6%BA%90%E5%A4%9C%E6%99%AF.jpg'
  rapeseed   = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%E5%A9%BA%E6%BA%90%E6%B1%9F%E5%B2%AD%E2%80%94%E2%80%94%E5%81%B6%E9%81%87%E5%B1%B1%E4%B8%9C%E6%88%B7%E5%A4%96%E8%80%81%E4%B9%A1_%2813375319634%29.jpg/960px-%E5%A9%BA%E6%BA%90%E6%B1%9F%E5%B2%AD%E2%80%94%E2%80%94%E5%81%B6%E9%81%87%E5%B1%B1%E4%B8%9C%E6%88%B7%E5%A4%96%E8%80%81%E4%B9%A1_%2813375319634%29.jpg'
  sixi       = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Sixi_Village_-_panoramio.jpg/960px-Sixi_Village_-_panoramio.jpg'
  wangkou    = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Wangkou_Village%2C_Wuyuan.jpg/960px-Wangkou_Village%2C_Wuyuan.jpg'
  cave       = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Baishiya_Karst_Cave.jpg/960px-Baishiya_Karst_Cave.jpg'
  waterfall  = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Mount_Sanbai%2C_source_of_the_Dongjiang_River.jpg/960px-Mount_Sanbai%2C_source_of_the_Dongjiang_River.jpg'
  hotelbed   = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Bed_in_hotel_room_2.jpg/960px-Bed_in_hotel_room_2.jpg'
  chrys      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/A_Large_Pack_of_Chrysanthemum_tea_%28MY_and_SG%29.jpg/960px-A_Large_Pack_of_Chrysanthemum_tea_%28MY_and_SG%29.jpg'
  greentea   = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Green_tea_leaves_and_a_cloudy_sky_01.jpg/960px-Green_tea_leaves_and_a_cloudy_sky_01.jpg'
  sweetpotato= 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Dried_sweet_potato_shreds.jpg/960px-Dried_sweet_potato_shreds.jpg'
  tote       = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Tote_bag-making_09.jpg/960px-Tote_bag-making_09.jpg'
  tofu       = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Authentic_Mapo_Tofu.jpg/960px-Authentic_Mapo_Tofu.jpg'
  shoes      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Hiking_shoes_Lowa.jpg/960px-Hiking_shoes_Lowa.jpg'
  sunglasses = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/2008-07-27_Sunglasses.jpg/960px-2008-07-27_Sunglasses.jpg'
  sedan      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Audi_RS3_8Y_Sedan_1X7A7298.jpg/960px-Audi_RS3_8Y_Sedan_1X7A7298.jpg'
  hatch      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/16-08-17-Infiniti_Q30_RalfR-WP_20160817_10_57_49_Pro.jpg/960px-16-08-17-Infiniti_Q30_RalfR-WP_20160817_10_57_49_Pro.jpg'
  plane      = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Aeroflot_Airbus_A330_Kustov.jpg/960px-Aeroflot_Airbus_A330_Kustov.jpg'
  battery    = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Canon_LP-E6NH_BATTERY_PACK%283%29.jpg/960px-Canon_LP-E6NH_BATTERY_PACK%283%29.jpg'
  raincoat   = 'https://picsum.photos/id/1080/300/300'
  av1        = 'https://picsum.photos/id/1027/200/200'
  av2        = 'https://picsum.photos/id/64/200/200'
  av3        = 'https://picsum.photos/id/91/200/200'
  av4        = 'https://picsum.photos/id/177/200/200'
  av5        = 'https://picsum.photos/id/338/200/200'
}

# Order matters: specific keywords first
$rules = @(
  @{ k = 'shaiqiu'; u = $u.huangling },
  @{ k = 'Huangling'; u = $u.huangling },
  @{ k = 'Moon Bay'; u = $u.wangkou },
  @{ k = 'Lingyan'; u = $u.cave },
  @{ k = 'Wunvzhou'; u = $u.night },
  @{ k = 'Qingyuan'; u = $u.qingyuan },
  @{ k = 'rapeseed'; u = $u.rapeseed },
  @{ k = 'Wolong'; u = $u.waterfall },
  @{ k = 'waterfall'; u = $u.waterfall },
  @{ k = 'photographer'; u = $u.av1 },
  @{ k = 'woman traveler'; u = $u.av2 },
  @{ k = 'backpacker'; u = $u.av3 },
  @{ k = 'autumn sunlight'; u = $u.av4 },
  @{ k = 'female artist'; u = $u.av5 },
  @{ k = 'boutique hotel exterior'; u = $u.sixi },
  @{ k = 'hotel courtyard'; u = $u.wangkou },
  @{ k = 'hotel'; u = $u.hotelbed },
  @{ k = 'family suite'; u = $u.hotelbed },
  @{ k = 'chrysanthemum'; u = $u.chrys },
  @{ k = 'green tea'; u = $u.greentea },
  @{ k = 'sweet potato'; u = $u.sweetpotato },
  @{ k = 'tote bag'; u = $u.tote },
  @{ k = 'postcard'; u = $u.huangling },
  @{ k = 'steamed pork'; u = $u.tofu },
  @{ k = 'tofu'; u = $u.tofu },
  @{ k = 'hiking shoes'; u = $u.shoes },
  @{ k = 'raincoat'; u = $u.raincoat },
  @{ k = 'sunglasses'; u = $u.sunglasses },
  @{ k = 'power bank'; u = $u.battery },
  @{ k = 'fridge magnet'; u = $u.jiangwan },
  @{ k = 'MPV'; u = $u.hatch },
  @{ k = 'hatchback'; u = $u.hatch },
  @{ k = 'sedan'; u = $u.sedan },
  @{ k = 'airplane'; u = $u.plane }
)

$utf8 = New-Object System.Text.UTF8Encoding -ArgumentList $false
$files = Get-ChildItem -Path (Join-Path $root 'pages'), (Join-Path $root 'data') -Recurse -Include *.js, *.wxml, *.wxss -File
$changed = 0
$left = 0

foreach ($f in $files) {
  $text = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $before = $text
  $text = [regex]::Replace($text, 'https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image\?prompt=([^&]+)&image_size=[a-z0-9_]+', {
    param($m)
    $prompt = [uri]::UnescapeDataString($m.Groups[1].Value)
    foreach ($r in $rules) {
      if ($prompt.IndexOf($r.k, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
        return $r.u
      }
    }
    return $u.huangling
  })
  if ($text -ne $before) {
    [System.IO.File]::WriteAllText($f.FullName, $text, $utf8)
    $changed++
  }
  $left += ([regex]::Matches($text, 'text_to_image')).Count
}

Write-Output ("FILES CHANGED: " + $changed)
Write-Output ("AI URL LEFT: " + $left)
