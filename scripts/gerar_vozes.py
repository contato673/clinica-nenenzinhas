"""Gera as narrações do jogo com vozes neurais (edge-tts).

Lê falas.json e escreve em site/voz/:
  - um .mp3 por fala/variação/gênero
  - manifest.json com as chaves disponíveis

Placeholders nas falas:
  {ele} {Ele} {o} {nene} {Nene} {dele}   -> gênero do nenê (g = f | m)
  {dr} {Dr}                               -> título do médico (d = a | o)
Chave do arquivo: <id>.<variação>[.<g>][.<d>]
Nomes: nome.<slug>.mp3
"""
import asyncio, hashlib, json, os, re, sys, unicodedata

import edge_tts

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, "site", "voz")

BEBE = {
    "f": {"ele": "ela", "Ele": "Ela", "o": "a", "nene": "nenenzinha", "Nene": "Nenenzinha", "dele": "dela"},
    "m": {"ele": "ele", "Ele": "Ele", "o": "o", "nene": "nenenzinho", "Nene": "Nenenzinho", "dele": "dele"},
}
MED = {"a": {"dr": "doutora", "Dr": "Doutora", "odr": "a"}, "o": {"dr": "doutor", "Dr": "Doutor", "odr": "o"}}
CHAVES_BEBE = set(BEBE["f"].keys())
CHAVES_MED = set(MED["a"].keys())


def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()


def expandir(fid, i, texto):
    usados = set(re.findall(r"\{(\w+)\}", texto))
    gs = ["f", "m"] if usados & CHAVES_BEBE else [None]
    ds = ["a", "o"] if usados & CHAVES_MED else [None]
    for g in gs:
        for d in ds:
            vals = {}
            if g:
                vals.update(BEBE[g])
            if d:
                vals.update(MED[d])
            chave = f"{fid}.{i}" + (f".{g}" if g else "") + (f".{d}" if d else "")
            yield chave, texto.format(**vals) if vals else texto


async def falar(texto, destino, voz, rate, pitch, tentativas=4):
    for t in range(tentativas):
        try:
            com = edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch)
            await com.save(destino + ".tmp")
            os.replace(destino + ".tmp", destino)
            return True
        except Exception as e:  # rede instável: tenta de novo
            print(f"  falhou ({e}); tentativa {t + 1}", file=sys.stderr)
            await asyncio.sleep(2 + t * 3)
    return False


async def main():
    with open(os.path.join(RAIZ, "falas.json"), encoding="utf-8") as f:
        cfg = json.load(f)
    voz = cfg.get("voz", "pt-BR-FranciscaNeural")
    reserva = cfg.get("vozReserva", "pt-BR-FranciscaNeural")
    rate, pitch = cfg.get("rate", "+0%"), cfg.get("pitch", "+0Hz")
    os.makedirs(SAIDA, exist_ok=True)

    tarefas = []
    for fid, item in cfg["falas"].items():
        variantes = item if isinstance(item, list) else item["t"]
        r = rate if isinstance(item, list) else item.get("rate", rate)
        p = pitch if isinstance(item, list) else item.get("pitch", pitch)
        for i, txt in enumerate(variantes):
            for chave, texto in expandir(fid, i, txt):
                tarefas.append((chave, texto, r, p))
    for nome in cfg.get("nomes", []):
        tarefas.append((f"nome.{slug(nome)}", nome + "!", rate, pitch))

    manifesto = {}
    feitos = novos = 0
    sem = asyncio.Semaphore(4)

    async def uma(chave, texto, r, p):
        nonlocal feitos, novos
        h = hashlib.sha1(f"{voz}|{texto}|{r}|{p}".encode()).hexdigest()[:10]
        arq = f"{chave}.{h}.mp3"
        destino = os.path.join(SAIDA, arq)
        async with sem:
            if not os.path.exists(destino):
                ok = await falar(texto, destino, voz, r, p) or await falar(texto, destino, reserva, r, p)
                if not ok:
                    print(f"SEM AUDIO: {chave}", file=sys.stderr)
                    return
                novos += 1
        manifesto[chave] = arq
        feitos += 1

    await asyncio.gather(*(uma(*t) for t in tarefas))
    with open(os.path.join(SAIDA, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"voz": voz, "arquivos": manifesto}, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{feitos} falas prontas ({novos} novas) de {len(tarefas)}")


if __name__ == "__main__":
    asyncio.run(main())
