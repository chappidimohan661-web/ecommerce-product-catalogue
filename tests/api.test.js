// =====================================================
// SHOPZONE - DAY 15
// API FUNCTION TESTS
// =====================================================

import { describe, test, expect } from "vitest";

import {
    normalizeCharacter,
    createStressDataset,
    getSafeSearchValue
} from "@api";


// =====================================================
// TESTS
// =====================================================

describe("Day 15 API Functions", () => {

    test("should normalize API character data", () => {

        const character = {
            id: 1,
            name: "Rick Sanchez",
            status: "Alive",
            species: "Human",
            gender: "Male",

            location: {
                name: "Earth"
            },

            image:
                "https://example.com/rick.png",

            url:
                "https://example.com/api/character/1"
        };


        const result =
            normalizeCharacter(
                character,
                0
            );


        expect(result.id).toBe(1);

        expect(result.apiId).toBe(1);

        expect(result.name)
            .toBe("Rick Sanchez");

        expect(result.status)
            .toBe("Alive");

        expect(result.species)
            .toBe("Human");

        expect(result.location)
            .toBe("Earth");
    });


    test("should create exactly 15,000 records", () => {

        const records = [

            {
                id: 1,
                apiId: 1,
                name: "Rick Sanchez",
                status: "Alive",
                species: "Human",
                gender: "Male",
                location: "Earth",
                image:
                    "https://example.com/rick.png",
                apiUrl:
                    "https://example.com/1"
            },

            {
                id: 2,
                apiId: 2,
                name: "Morty Smith",
                status: "Alive",
                species: "Human",
                gender: "Male",
                location: "Earth",
                image:
                    "https://example.com/morty.png",
                apiUrl:
                    "https://example.com/2"
            }
        ];


        const result =
            createStressDataset(
                records,
                15000
            );


        expect(result)
            .toHaveLength(15000);
    });


    test("should handle empty API records", () => {

        expect(() => {

            createStressDataset(
                [],
                15000
            );

        }).toThrow();
    });


    test("should limit search input length", () => {

        const longInput =
            "a".repeat(200);


        const result =
            getSafeSearchValue(
                longInput,
                100
            );


        expect(result)
            .toHaveLength(100);
    });


    test("should safely handle non-string search input", () => {

        expect(
            getSafeSearchValue(null)
        ).toBe("");


        expect(
            getSafeSearchValue(12345)
        ).toBe("");


        expect(
            getSafeSearchValue(undefined)
        ).toBe("");
    });


    test("should trim and lowercase search input", () => {

        const result =
            getSafeSearchValue(
                "   RICK SANCHEZ   "
            );


        expect(result)
            .toBe("rick sanchez");
    });


    test("should create a valid 15,000 record dataset", () => {

        const records = [

            {
                id: 1,
                apiId: 1,
                name: "Test Character",
                status: "Alive",
                species: "Human",
                gender: "Male",
                location: "Earth",
                image: "",
                apiUrl: ""
            }
        ];


        const result =
            createStressDataset(
                records,
                15000
            );


        expect(result.length)
            .toBe(15000);

        expect(result[0].id)
            .toBe(1);

        expect(result[14999].id)
            .toBe(15000);
    });

});