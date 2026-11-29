# tools/download-real-images.ps1 - Download real photos into images/real/ via wsrv proxy
$root = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $root 'images\real'
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

$jobs = @(
  @{ n='huangling.jpg';  src='thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'; w=760 }
  @{ n='likeng.jpg';     src='thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'; w=760 }
  @{ n='jiangwan.jpg';   src='thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg'; w=760 }
  @{ n='moonbay.jpg';    src='thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Wangkou_Village%2C_Wuyuan.jpg/960px-Wangkou_Village%2C_Wuyuan.jpg'; w=760 }
  @{ n='cave.jpg';       src='thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Baishiya_Karst_Cave.jpg/960px-Baishiya_Karst_Cave.jpg'; w=760 }
  @{ n='night.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/6/66/%E5%A9%BA%E6%BA%90%E5%A4%9C%E6%99%AF.jpg/960px-%E5%A9%BA%E6%BA%90%E5%A4%9C%E6%99%AF.jpg'; w=760 }
  @{ n='qingyuan.jpg';   src='thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/%E5%A9%BA%E6%BA%90%E5%BA%86%E6%BA%90_%2813374962835%29.jpg/960px-%E5%A9%BA%E6%BA%90%E5%BA%86%E6%BA%90_%2813374962835%29.jpg'; w=760 }
  @{ n='rainbow.jpg';    src='thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Wuyuan_Qinghua_Caihong_Qiao_20120401-15.jpg/960px-Wuyuan_Qinghua_Caihong_Qiao_20120401-15.jpg'; w=760 }
  @{ n='rapeseed.jpg';   src='thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%E5%A9%BA%E6%BA%90%E6%B1%9F%E5%B2%AD%E2%80%94%E2%80%94%E5%81%B6%E9%81%87%E5%B1%B1%E4%B8%9C%E6%88%B7%E5%A4%96%E8%80%81%E4%B9%A1_%2813375319634%29.jpg/960px-%E5%A9%BA%E6%BA%90%E6%B1%9F%E5%B2%AD%E2%80%94%E2%80%94%E5%81%B6%E9%81%87%E5%B1%B1%E4%B8%9C%E6%88%B7%E5%A4%96%E8%80%81%E4%B9%A1_%2813375319634%29.jpg'; w=760 }
  @{ n='waterfall.jpg';  src='thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Mount_Sanbai%2C_source_of_the_Dongjiang_River.jpg/960px-Mount_Sanbai%2C_source_of_the_Dongjiang_River.jpg'; w=760 }
  @{ n='sixi.jpg';       src='thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Sixi_Village_-_panoramio.jpg/960px-Sixi_Village_-_panoramio.jpg'; w=760 }
  @{ n='hotelroom.jpg';  src='thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Bed_in_hotel_room_2.jpg/960px-Bed_in_hotel_room_2.jpg'; w=600 }
  @{ n='chrys.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/6/68/A_Large_Pack_of_Chrysanthemum_tea_%28MY_and_SG%29.jpg/960px-A_Large_Pack_of_Chrysanthemum_tea_%28MY_and_SG%29.jpg'; w=480 }
  @{ n='greentea.jpg';   src='thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Green_tea_leaves_and_a_cloudy_sky_01.jpg/960px-Green_tea_leaves_and_a_cloudy_sky_01.jpg'; w=480 }
  @{ n='sweetpotato.jpg';src='thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Dried_sweet_potato_shreds.jpg/960px-Dried_sweet_potato_shreds.jpg'; w=480 }
  @{ n='tote.jpg';       src='thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Tote_bag-making_09.jpg/960px-Tote_bag-making_09.jpg'; w=480 }
  @{ n='tofu.jpg';       src='thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Authentic_Mapo_Tofu.jpg/960px-Authentic_Mapo_Tofu.jpg'; w=480 }
  @{ n='shoes.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Hiking_shoes_Lowa.jpg/960px-Hiking_shoes_Lowa.jpg'; w=480 }
  @{ n='sunglasses.jpg'; src='thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/2008-07-27_Sunglasses.jpg/960px-2008-07-27_Sunglasses.jpg'; w=480 }
  @{ n='sedan.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Audi_RS3_8Y_Sedan_1X7A7298.jpg/960px-Audi_RS3_8Y_Sedan_1X7A7298.jpg'; w=480 }
  @{ n='hatch.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/9/94/16-08-17-Infiniti_Q30_RalfR-WP_20160817_10_57_49_Pro.jpg/960px-16-08-17-Infiniti_Q30_RalfR-WP_20160817_10_57_49_Pro.jpg'; w=480 }
  @{ n='plane.jpg';      src='thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Aeroflot_Airbus_A330_Kustov.jpg/960px-Aeroflot_Airbus_A330_Kustov.jpg'; w=480 }
  @{ n='battery.jpg';    src='thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Canon_LP-E6NH_BATTERY_PACK%283%29.jpg/960px-Canon_LP-E6NH_BATTERY_PACK%283%29.jpg'; w=480 }
  @{ n='raincoat.jpg';   src='picsum.photos/id/1080/400/300'; w=480 }
  @{ n='avatar1.jpg';    src='randomuser.me/api/portraits/men/32.jpg';   w=200 }
  @{ n='avatar2.jpg';    src='randomuser.me/api/portraits/women/44.jpg'; w=200 }
  @{ n='avatar3.jpg';    src='randomuser.me/api/portraits/men/75.jpg';   w=200 }
  @{ n='avatar4.jpg';    src='randomuser.me/api/portraits/women/68.jpg'; w=200 }
  @{ n='avatar5.jpg';    src='randomuser.me/api/portraits/women/12.jpg'; w=200 }
)

$ok = 0; $fail = 0
foreach ($j in $jobs) {
  $url = 'https://wsrv.nl/?url=' + [uri]::EscapeDataString($j.src) + '&w=' + $j.w + '&output=jpg&q=80'
  $out = Join-Path $dir $j.n
  & curl.exe -sL -o $out --max-time 55 $url | Out-Null
  if (Test-Path $out) {
    $bytes = [System.IO.File]::ReadAllBytes($out)
    if ($bytes.Length -gt 200 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xD8) {
      $ok++; Write-Output ("OK  {0}  {1}B" -f $j.n, $bytes.Length)
      continue
    }
  }
  $fail++; Write-Output ("FAIL {0}" -f $j.n)
}
$total = (Get-ChildItem $dir -Filter *.jpg | Measure-Object -Property Length -Sum).Sum
Write-Output ("DONE ok=$ok fail=$fail total={0}KB" -f [math]::Round($total/1KB,1))
