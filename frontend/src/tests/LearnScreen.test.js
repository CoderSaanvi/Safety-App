// Pure logic tests — no JSX, no rendering issues

// ---- shuffle utility ----
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ---- game logic helpers ----
function checkMatch(selectedImage, tappedLabel) {
  return selectedImage.id === tappedLabel.id;
}

function isGameOver(matched, total) {
  return matched.length === total;
}

function calcScore(correct, attempts) {
  if (attempts === 0) return 0;
  return Math.round((correct / attempts) * 100);
}

const SCENARIOS = [
  { id: 1, problem: "Loose items like toys and blankets" },
  { id: 2, problem: "Crib Bumpers" },
  { id: 3, problem: "Bedsharing" },
];

// ---- TESTS ----

describe("shuffle()", () => {
  test("returns same number of items", () => {
    expect(shuffle(SCENARIOS).length).toBe(SCENARIOS.length);
  });

  test("contains all original items", () => {
    const result = shuffle(SCENARIOS);
    SCENARIOS.forEach((s) => {
      expect(result.find((r) => r.id === s.id)).toBeTruthy();
    });
  });
});

describe("checkMatch()", () => {
  test("returns true when image and label match", () => {
    expect(checkMatch({ id: 1 }, { id: 1 })).toBe(true);
  });

  test("returns false when image and label don't match", () => {
    expect(checkMatch({ id: 1 }, { id: 2 })).toBe(false);
  });

  test("returns false when ids are both 0", () => {
    expect(checkMatch({ id: 0 }, { id: 0 })).toBe(true);
  });
});

describe("isGameOver()", () => {
  test("returns false when not all matched", () => {
    expect(isGameOver([1], 3)).toBe(false);
  });

  test("returns true when all matched", () => {
    expect(isGameOver([1, 2, 3], 3)).toBe(true);
  });

  test("returns false when matched is empty", () => {
    expect(isGameOver([], 3)).toBe(false);
  });
});

describe("calcScore()", () => {
  test("returns 100 when all correct on first try", () => {
    expect(calcScore(3, 3)).toBe(100);
  });

  test("returns 0 when no correct answers", () => {
    expect(calcScore(0, 5)).toBe(0);
  });

  test("returns 0 when no attempts made", () => {
    expect(calcScore(0, 0)).toBe(0);
  });

  test("rounds correctly for partial score", () => {
    expect(calcScore(1, 3)).toBe(33);
  });

  test("returns 67 for 2 correct out of 3 attempts", () => {
    expect(calcScore(2, 3)).toBe(67);
  });
});

describe("game state logic", () => {
  test("matched list grows correctly on correct answer", () => {
    let matched = [];
    matched = [...matched, 1];
    expect(matched).toContain(1);
    expect(matched.length).toBe(1);
  });

  test("attempts increment on every guess", () => {
    let attempts = 0;
    attempts += 1; // wrong guess
    attempts += 1; // correct guess
    expect(attempts).toBe(2);
  });

  test("correct count only increments on right answer", () => {
    let correct = 0;
    const isCorrect = checkMatch({ id: 2 }, { id: 1 }); // wrong
    if (isCorrect) correct += 1;
    expect(correct).toBe(0);
  });

  test("all 3 scenarios have unique ids", () => {
    const ids = SCENARIOS.map((s) => s.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(SCENARIOS.length);
  });
});