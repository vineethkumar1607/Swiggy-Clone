import { sum } from "../utils/dummyTest"

test("Function should return the sum of two numbers", () => {
    const result = sum(4, 4)

    //  Assertion
    expect(result).toBe(8)
})