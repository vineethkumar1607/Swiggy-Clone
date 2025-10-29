import { render, screen } from "@testing-library/react"
import Card from "../components/Card"
import resCardData from "../mockData/resCardData.json";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router";

describe("card component", () => {
    const mockRescardData = {...resCardData[0], restaurantId: resCardData[0].id}
    // console.log("Full mock data:", JSON.stringify(mockRescardData, null, 2));

    it("should render restuarant information correctly", () => {
        render(
            <BrowserRouter>
                <Card {...mockRescardData} />
            </BrowserRouter>)

        const title = screen.getByRole("heading", { name: mockRescardData.title, level:3  })
        const image = screen.getByRole("img")
        const restuarantLink = screen.getByRole("link");

        expect(title).toBeInTheDocument()
        expect(image).toHaveAttribute("src", mockRescardData.imageUrl)
        expect(image).toHaveAttribute("alt", mockRescardData.title)
        expect(restuarantLink).toHaveAttribute("href", `/restaurants/${mockRescardData.restaurantId}`);
    })

})