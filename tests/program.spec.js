// @ts-check
const { test, expect } = require("@playwright/test");
const P = require("../program.js");
const L = require("../logic.js");

const WEEKS = Array.from({ length: 12 }, (_, index) => index + 1);

test("elke training duurt in elke week 20 tot 30 minuten", () => {
  for (const workout of P.workouts) {
    for (const week of WEEKS) {
      for (const recover of [false, true]) {
        const minutes = P.estimateMinutes(workout, P.planForWeek(week, recover));
        expect(minutes, `${workout.title}, week ${week}`).toBeGreaterThanOrEqual(20);
        expect(minutes, `${workout.title}, week ${week}`).toBeLessThanOrEqual(30);
      }
    }
  }
});

test("er zijn vier trainingen en elk weekschema heeft vier dagen met één aansluitend paar", () => {
  const order = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"];
  expect(P.workouts).toHaveLength(4);
  for (const schedule of Object.values(P.schedules)) {
    const gaps = schedule.days.map((day, index) => {
      const next = schedule.days[(index + 1) % 4];
      return (order.indexOf(next) - order.indexOf(day) + 7) % 7;
    });
    expect(gaps).toEqual([2, 2, 2, 1]);
  }
});

test("elke oefening gebruikt een beschikbaar gewicht en heeft uitleg en alternatieven", () => {
  for (const workout of P.workouts) {
    for (const move of workout.moves) {
      move.kg.forEach(weight => expect([12, 16, 20]).toContain(weight));
      if (/squat/i.test(move.name)) expect(move.kg).toEqual([12, 12, 12]);
      expect(P.guides[move.name], move.name).toBeTruthy();
      expect(P.alternatives[move.name], move.name).toBeTruthy();
    }
  }
  for (const name of Object.values(P.alternatives).flat()) expect(P.guides[name], name).toBeTruthy();
});

test("kettlebelloefeningen krijgen altijd een gewichtsveld", () => {
  for (const workout of P.workouts) {
    const exercises = P.exercisesFor(workout, P.planForWeek(1, false)).slice(1, -1);
    for (const exercise of exercises) {
      expect(L.exerciseFields(exercise).map(field => field[0]), exercise[0]).toContain("weight");
    }
  }
});

test("oude trainingen houden hun eigen oefeningnamen", () => {
  expect(P.legacyExerciseNames("Kracht A + fietsen")[2]).toBe("Chest press");
  expect(P.legacyExerciseNames("Kracht A · kettlebell")[1]).toBe("Kettlebell deadlift");
  expect(P.legacyExerciseNames("onbekend")).toEqual([]);
  expect(P.legacyExerciseNames("constructor")).toEqual([]);
});

test("de bovenkant van de herhalingsrange wordt uit het voorschrift gelezen", () => {
  expect(P.topOfRange("3 × 6–8 per kant")).toBe(8);
  expect(P.topOfRange("2 × 10–15")).toBe(15);
  expect(P.topOfRange("3 min")).toBe(0);
});
