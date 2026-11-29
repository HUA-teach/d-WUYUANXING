# tools/replace-images.ps1 - 将 picsum 占位图替换为婺源真实风景/主题图
#
# 真实照片来源（Wikimedia Commons，CC 授权，可替换为自拍图）：
#   篁岭：File:Huangling Village 20231020 11.jpg
#   李坑：File:1 likeng wuyuan jiangxi 2025.jpg
#   江湾：File:Wuyuan Jiangwan 20120331-01.jpg
# 其余景点/商品/头像使用 AI 写实图（text_to_image），可按需替换成本地照片。

$root = Split-Path -Parent $PSScriptRoot
$aiBase = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={0}&image_size={1}'

function New-Ai([string]$prompt, [string]$size) {
  return ($aiBase -f [uri]::EscapeDataString($prompt), $size)
}

# 真实照片（960px 缩略图，兼顾清晰度与加载速度）
$realHuangling = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Huangling_Village_20231020_11.jpg/960px-Huangling_Village_20231020_11.jpg'
$realLikeng = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/1_likeng_wuyuan_jiangxi_2025.jpg/960px-1_likeng_wuyuan_jiangxi_2025.jpg'
$realJiangwan = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Wuyuan_Jiangwan_20120331-01.jpg/960px-Wuyuan_Jiangwan_20120331-01.jpg'

# 横版主题图（同主题多个尺寸统一复用一张，保证页面间视觉一致）
$themes = @{
  '1015' = $realHuangling
  '1044' = $realLikeng
  '787'  = $realJiangwan
  '1018' = New-Ai 'Wuyuan Moon Bay, crescent shaped green island surrounded by emerald river, morning mist, Huizhou village in background, photorealistic landscape travel photography' 'landscape_4_3'
  '1036' = New-Ai 'Lingyan Cave in Wuyuan Jiangxi, karst cave interior with stalactites and colorful lighting, wooden walkway, photorealistic' 'landscape_4_3'
  '1039' = New-Ai 'Wunvzhou resort in Wuyuan at night, Huizhou style white wall buildings, golden lights reflected on water, light show, photorealistic' 'landscape_4_3'
  '1082' = New-Ai 'Qingyuan ancient village in Wuyuan in spring, yellow rapeseed flower fields around white wall black tile Huizhou houses, photorealistic aerial view' 'landscape_4_3'
  '3'    = New-Ai 'Wolong Valley in Wuyuan, waterfall in lush green forest, clear rocky stream with mist, photorealistic nature photography' 'landscape_4_3'
  '1027' = New-Ai 'portrait of a Chinese male photographer in his forties holding a camera, outdoor natural light, photorealistic headshot' 'square'
  '64'   = New-Ai 'portrait of a friendly young Chinese woman traveler smiling, natural light, photorealistic headshot' 'square'
  '91'   = New-Ai 'portrait of a young Chinese male backpacker wearing a backpack, outdoor, photorealistic headshot' 'square'
  '177'  = New-Ai 'portrait of a Chinese woman traveler in autumn sunlight, photorealistic headshot' 'square'
  '338'  = New-Ai 'portrait of a Chinese female artist holding a sketchbook, photorealistic headshot' 'square'
  '1060' = New-Ai 'premium dried imperial chrysanthemum tea in a gift box, product photography, warm light, clean background' 'square'
  '1062' = New-Ai 'canvas tote bag printed with autumn harvest drying racks pattern, product photography, clean background' 'square'
  '1071' = New-Ai 'silver seven seat MPV car for rental, product photography on mountain road, photorealistic' 'landscape_4_3'
  '1072' = New-Ai 'compact economy hatchback car for rental, product photography outdoors, photorealistic' 'landscape_4_3'
  '1074' = New-Ai 'hand painted Wuyuan scenery postcard set, product photography, clean background' 'square'
  '1080' = New-Ai 'dried sweet potato snacks in kraft paper bag, food product photography, clean background' 'square'
  '1084' = New-Ai 'Huizhou horse head wall fridge magnet souvenir, product photography, clean background' 'square'
  '225'  = New-Ai 'Wuyuan green tea leaves in a tin can, product photography, clean background' 'square'
  '292'  = New-Ai 'Chinese braised tofu with green rice cake dish, food photography, warm light' 'square'
  '21'   = New-Ai 'anti slip hiking shoes, product photography, clean background' 'square'
  '250'  = New-Ai 'polarized sunglasses, product photography, clean background' 'square'
  '366'  = New-Ai '20000mAh portable power bank, product photography, clean background' 'square'
  '133'  = New-Ai 'white business sedan car for rental, product photography on mountain road, photorealistic' 'landscape_4_3'
  '111'  = New-Ai 'economy sedan car for rental, product photography outdoors, photorealistic' 'landscape_4_3'
}

# 竖版全屏背景（引导页/登录页/识别页）
$portraits = @{
  '1015' = New-Ai 'Wuyuan Huangling village autumn shaiqiu, bamboo drying trays with red chili peppers and corn, Huizhou white wall black tile houses on mountain, golden sunlight, vertical composition, photorealistic travel photography' 'portrait_16_9'
  '1018' = New-Ai 'Wuyuan Moon Bay in early morning, crescent shaped island in emerald river with mist, Huizhou village, vertical composition, photorealistic landscape photography' 'portrait_16_9'
  '1036' = New-Ai 'Lingyan Cave in Wuyuan, colorful illuminated karst cave interior, vertical composition, photorealistic' 'portrait_16_9'
  '1039' = New-Ai 'Wunvzhou Huizhou style town at night with golden lights and water reflection, vertical composition, photorealistic' 'portrait_16_9'
}

# 文件级覆盖（同一占位 id 在不同页面含义不同）
$fileOverrides = @{
  'hotels.js' = @{
    'https://picsum.photos/id/1015/750/500' = New-Ai 'Huizhou style boutique hotel exterior, white walls and black tiles, wooden courtyard, photorealistic hotel photography' 'landscape_4_3'
    'https://picsum.photos/id/1036/750/500' = New-Ai 'cozy boutique hotel room with wooden furniture and Huizhou style lattice window, warm lighting, photorealistic' 'landscape_4_3'
    'https://picsum.photos/id/1044/750/500' = New-Ai 'hotel courtyard with bamboo, stone path and white wall Huizhou architecture, photorealistic' 'landscape_4_3'
    'https://picsum.photos/id/1036/300/200' = New-Ai 'deluxe hotel room with two beds and wooden decor, photorealistic interior photography' 'landscape_4_3'
    'https://picsum.photos/id/1015/300/200' = New-Ai 'hotel double room with large bed and Huizhou style window, photorealistic interior' 'landscape_4_3'
    'https://picsum.photos/id/1044/300/200' = New-Ai 'family suite hotel room with living area, warm wood tones, photorealistic interior' 'landscape_4_3'
  }
  'orders.js' = @{
    'https://picsum.photos/id/111/300/200' = New-Ai 'airplane wing above a sea of clouds at sunrise, travel photography, photorealistic' 'landscape_4_3'
  }
  'serviceData.js' = @{
    'https://picsum.photos/id/1080/200/200' = New-Ai 'portable raincoat folded neatly, outdoor equipment product photography, clean background' 'square'
  }
}

$files = Get-ChildItem -Path (Join-Path $root 'pages'), (Join-Path $root 'data') -Recurse -Include *.js, *.wxml, *.wxss -File
$total = 0
$left = 0
$utf8NoBom = New-Object System.Text.UTF8Encoding -ArgumentList $false

foreach ($f in $files) {
  $text = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
  $before = $text

  # 1) 文件级覆盖优先
  if ($fileOverrides.ContainsKey($f.Name)) {
    foreach ($k in $fileOverrides[$f.Name].Keys) {
      $text = $text.Replace($k, $fileOverrides[$f.Name][$k])
    }
  }

  # 2) 通用替换：竖版优先，再按主题
  $text = [regex]::Replace($text, 'https://picsum\.photos/id/(\d+)/(\d+)/(\d+)', {
    param($m)
    $id = $m.Groups[1].Value
    $w = [int]$m.Groups[2].Value
    $h = [int]$m.Groups[3].Value
    if ($h -ge [math]::Round($w * 1.5) -and $portraits.ContainsKey($id)) {
      return $portraits[$id]
    }
    if ($themes.ContainsKey($id)) {
      return $themes[$id]
    }
    return $m.Value
  })

  if ($text -ne $before) {
    [System.IO.File]::WriteAllText($f.FullName, $text, $utf8NoBom)
    $total++
  }

  $left += ([regex]::Matches($text, 'picsum\.photos')).Count
}

Write-Output ("FILES CHANGED: " + $total)
Write-Output ("PICSUM LEFT: " + $left)
