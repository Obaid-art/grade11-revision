# Adds the click animations to the deck built by make_pptx.py.
#   vdNN_kkk   video clip of click NN: it appears on the click and starts playing at once; it rests on its last frame
# Also gives every slide a gentle fade and groups the slides into sections (one per topic).
param([string]$File, [string]$Sections)
$pp = New-Object -ComObject PowerPoint.Application
$d = $pp.Presentations.Open($File, $false, $false, $false)
$clips = 0
foreach ($s in $d.Slides) {
    $items = @()
    foreach ($sh in $s.Shapes) {
        if ($sh.Name -match '^vd(\d+)_(\d+)$') { $items += [pscustomobject]@{ Click = [int]$Matches[1]; Shape = $sh } }
    }
    foreach ($it in ($items | Sort-Object Click)) {
        $e = $s.TimeLine.MainSequence.AddEffect($it.Shape, 1, 0, 1)
        $e2 = $s.TimeLine.MainSequence.AddEffect($it.Shape, 83, 0, 2)
        $clips++
    }
    $s.SlideShowTransition.EntryEffect = 3849
    $s.SlideShowTransition.Duration = 0.8
}
if ($Sections -and (Test-Path $Sections)) {
    $list = Get-Content $Sections -Raw -Encoding UTF8 | ConvertFrom-Json
    for ($i = $list.Count - 1; $i -ge 0; $i--) { [void]$d.SectionProperties.AddBeforeSlide([int]$list[$i].first, [string]$list[$i].name) }
    [void]$d.SectionProperties.AddBeforeSlide(1, 'Start')
}
$d.Save()
$d.Close()
Write-Output "animated $clips clips"
