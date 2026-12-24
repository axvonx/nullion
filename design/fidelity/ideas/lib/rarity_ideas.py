# python3 -I ideas/lib/rarity_ideas.py: ideas/rarity-ideas.html, the ideas still in words under the rarity section: folklore for other places (mine) and Error critters (ideas/g6/more.json).
import json, html, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; e = lambda t: html.escape(str(t), quote=True)
MYTH = [('Domovoi', 'OS userspace', 'The Slavic house spirit who does chores at night and sulks if nobody thanks him: a background service (daemon).'),
        ('Cerberus', 'System call entry', 'The three-headed dog at the gate: nobody gets past without being checked. The login system Kerberos is named after him.'),
        ('One of the Fates', 'Scheduler', 'She spins a thread, measures it and cuts it: the life of a thread.'),
        ('Will-o’-the-wisp', 'Band gap', 'A small light that is suddenly on the other side of the wall: tunnelling.'),
        ('Baku', 'Virtual devices', 'The Japanese dream eater, who swallows a whole dream machine: deleting a virtual machine.'),
        ('Kitsune', 'Browser', 'A fox who passes for somebody else until you see its tail: a page pretending to be another.')]
item = lambda kind, n, where, what: f'<li class="s" data-p="{kind}" data-n="{e(n)}"><label><input type="checkbox"> <b>{e(n)}</b>, {e(where)}</label><p>{e(what)}</p></li>'
more = json.loads((R / 'g6/more.json').read_text()); assert 4 <= len(more) <= 6, len(more)
(R / 'rarity-ideas.html').write_text('<h3>Next mythic ones, if you like the idea</h3><p>Tick the ones to draw.</p><ul class="share">' + ''.join(item('Draw mythic', *x) for x in MYTH) + '</ul><h3>Next Error ones</h3><ul class="share">' + ''.join(item('Draw error', x['name'], x['layer'], f"{x['what']} {x['true']}") for x in more) + '</ul>')
