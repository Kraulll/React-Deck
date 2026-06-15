import React, { useEffect, useState } from "react";
import Card from "./Card";
import axios from "axios";
import "./Deck.css";

// ✅ Define your API base URL at the top
const API_BASE_URL = "https://deckofcardsapi.com/api/deck";

function Deck() {
  const [deck, setDeck] = useState(null);
  const [drawn, setDrawn] = useState([]);
  const [isShuffling, setIsShuffling] = useState(false);

  useEffect(() => {
    async function fetchDeck() {
      const res = await axios.get(`${API_BASE_URL}/new/shuffle/`);
      setDeck(res.data);
    }
    fetchDeck();
  }, []);

  async function drawCard() {
    try {
      const res = await axios.get(`${API_BASE_URL}/${deck.deck_id}/draw/?count=1`);
      if (res.data.remaining === 0) throw new Error("Deck empty!");
      const card = res.data.cards[0];
      setDrawn(d => [
        ...d,
        {
          id: card.code,
          name: `${card.value} of ${card.suit}`,
          image: card.image,
        },
      ]);
    } catch (err) {
      alert(err);
    }
  }

  async function shuffleDeck() {
    setIsShuffling(true);
    await axios.get(`${API_BASE_URL}/${deck.deck_id}/shuffle/`);
    setDrawn([]);
    setIsShuffling(false);
  }

  return (
    <div className="Deck">
      <button onClick={drawCard} disabled={isShuffling}>
        Draw Card
      </button>
      <button onClick={shuffleDeck} disabled={isShuffling}>
        {isShuffling ? "Shuffling..." : "Shuffle Deck"}
      </button>

      <div className="Deck-cards">
        {drawn.map(c => (
          <Card key={c.id} image={c.image} />
        ))}
      </div>
    </div>
  );
}

export default Deck;
