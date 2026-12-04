"""Generate slides.pptx for HW2 (max 12 slides)."""
from pathlib import Path

from pptx import Presentation
from pptx.util import Inches, Pt

OUT = Path(__file__).resolve().parents[1] / "slides.pptx"


def add_title(prs, title, subtitle=""):
    slide = prs.slides.add_slide(prs.slide_layouts[0])
    slide.shapes.title.text = title
    if subtitle and slide.placeholders[1]:
        slide.placeholders[1].text = subtitle
    return slide


def add_bullets(prs, title, bullets):
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = title
    tf = slide.shapes.placeholders[1].text_frame
    tf.clear()
    for i, b in enumerate(bullets):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = b
        p.level = 0
        p.font.size = Pt(18)
    return slide


def main():
    prs = Presentation()
    add_title(
        prs,
        "HW2 – Neo4j vs MongoDB",
        "D14S · Here we Go + McTominay · grafo unificato",
    )
    add_bullets(
        prs,
        "Obiettivo",
        [
            "Unire i due HW1 MongoDB in un solo modello Neo4j",
            "Stesso dominio dati (JSON aggiornati)",
            "Confrontare modellazione, query e prestazioni (PROFILE)",
        ],
    )
    add_bullets(
        prs,
        "Due modelli Mongo (HW1)",
        [
            "Here we Go: players (embedded transfers/valuations) + clubs",
            "McTominay: matches (events) + player_stats",
            "Chiavi di join: player_id, club_id, competition_id, game_id",
        ],
    )
    add_bullets(
        prs,
        "Modello grafo Neo4j",
        [
            "Nodi: Player, Club, Match, Competition",
            "Edge: CURRENTLY_AT, TRANSFERRED_TO, APPEARED_IN, SCORED",
            "Edge: HOME_TEAM, AWAY_TEAM, IN_COMPETITION",
            "Diagramma: diagrams/graph_model.mmd",
        ],
    )
    add_bullets(
        prs,
        "Esempio documento → grafo",
        [
            "players.transfers_history[] → (Player)-[:TRANSFERRED_TO]->(Club)",
            "player_stats → (Player)-[:APPEARED_IN]->(Match)",
            "matches.home/away → HOME_TEAM / AWAY_TEAM",
            "events Goals → (Player)-[:SCORED]->(Match)",
        ],
    )
    add_bullets(
        prs,
        "Workload (estratto)",
        [
            "Da HW1: OP1 transfer, OP2 peak club, OP7 giovani, OP8 fee/stagione",
            "Da McTominay: OP-M1 partite club, OP-M2 gol giocatore",
            "Grafo: OP9 raccomandazione, OP10 shortestPath, OP11 ≥3 hop",
        ],
    )
    add_bullets(
        prs,
        "Query dove Cypher vince",
        [
            "OP9 compagni di partita → club di transfer",
            "OP10 shortestPath (assente in Mongo)",
            "OP11 Player→Match→Club→Competition",
            "In Mongo servono $lookup / BFS applicativi",
        ],
    )
    add_bullets(
        prs,
        "Vincoli e indici",
        [
            "UNIQUE: player_id, club_id, game_id, competition_id",
            "$jsonSchema (range/enum/regex) non replicato 1:1 → check in import",
            "Indici su sub_position/dob, club_id, season + PROFILE before/after",
        ],
    )
    add_bullets(
        prs,
        "Import",
        [
            "JSON → CSV (export_csv_from_json.py) → load_via_driver.py",
            "Players/clubs/transfer completi; match/stats anche in subset lab",
            "Conteggi: output load / load_counts.txt",
        ],
    )
    add_bullets(
        prs,
        "Scoperta più inattesa",
        [
            "Il grafo non accelera magicamente i filtri già denormalizzati (OP7)",
            "Il guadagno è su path cross-collezione (OP9–OP11)",
            "Senza indici Neo4j fa LabelScan: PROFILE lo rende evidente",
        ],
    )
    add_bullets(
        prs,
        "Quando usare cosa",
        [
            "Mongo: scheda completa, validazione, geo, update embedded",
            "Neo4j: raccomandazioni, cammini, hop multipli sul dataset unito",
            "D14S: un grafo solo vale più di due silos Mongo",
        ],
    )
    add_bullets(
        prs,
        "Come riprodurre",
        [
            "Seguire homework2/README.md in ordine",
            "Docker Neo4j + script Python",
            "Tutto il materiale è in homework2/",
        ],
    )
    prs.save(OUT)
    print("Wrote", OUT, "slides:", len(prs.slides))


if __name__ == "__main__":
    main()
