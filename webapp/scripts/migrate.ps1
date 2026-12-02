$root = 'C:\Users\User\Desktop\lume-bot\webapp'
$src = [IO.File]::ReadAllText('C:\Users\User\Desktop\lume-bot\legacy\index.html', [Text.Encoding]::UTF8)
$utf8 = New-Object Text.UTF8Encoding $false
$assets = "$root\src\assets"
New-Item -ItemType Directory -Force -Path $assets | Out-Null

$css = [regex]::Match($src, '<style>([\s\S]*?)</style>').Groups[1].Value.Trim() + "`n"
[IO.File]::WriteAllText("$root\src\styles.css", $css, $utf8)

$ms = [regex]::Matches($src, 'src="data:image/jpeg;base64,([^"]+)"')
$names = @('team','g1','g2','g3','g4','g5','g6','g7','g8','g9')
if ($ms.Count -lt $names.Count) { throw "Rasmlar yetarli emas: $($ms.Count)" }
for ($i = 0; $i -lt $names.Count; $i++) {
  [IO.File]::WriteAllBytes("$assets\$($names[$i]).jpg", [Convert]::FromBase64String($ms[$i].Groups[1].Value))
}

$scripts = [regex]::Matches($src, '<script>([\s\S]*?)</script>')
$js = ($scripts | Where-Object { $_.Groups[1].Value.Contains('var TX=') } | Select-Object -First 1).Groups[1].Value
$a = $js.IndexOf('var TX=')
$b = $js.IndexOf('var tg=')
$data = $js.Substring($a, $b - $a)
$data = [regex]::Replace($data, '(?m)^var (TX|C|S|M|R|T|WD|MO)=', 'export const $1=')
[IO.File]::WriteAllText("$root\src\data.js", "// Narx va matnlarni shu yerda o'zgartiring.`n" + $data, $utf8)

Write-Output ("OK images=" + $ms.Count + " css=" + $css.Length + " data=" + $data.Length)
Get-ChildItem $assets | ForEach-Object { $_.Name + " " + $_.Length }
([regex]::Matches($data, '(?m)^export const \w+') | ForEach-Object { $_.Value }) -join ', '
