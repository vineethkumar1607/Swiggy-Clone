import { render, screen } from "@testing-library/react";
import WithOpenStatus from "../components/WithOpenStatus"
import Card from '../components/Card'
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router";
import resCardData from '../mockData/resCardData.json'

describe("WithOpenStatus HOC", () => {
    const mockRescardData = resCardData[0]
    const EnhancedCard = WithOpenStatus(Card);
    it("should render OPEN NOW badge when isOpen is true", () => {
        render(
            <BrowserRouter>
                <EnhancedCard {...mockRescardData} />
            </BrowserRouter>
        )


        const openStatus = screen.getByText("OPEN NOW");
        const title = screen.getByText(mockRescardData.title)

        expect(openStatus).toBeInTheDocument()
        expect(title).toBeInTheDocument()


    })
})