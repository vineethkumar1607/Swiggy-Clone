import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { act } from "@testing-library/react";
import Body from '../components/Body.jsx';
import { BrowserRouter } from "react-router-dom";
import mockResListData from '../mockData/mockResListData.json';

// Mock fetch implementation
global.fetch = jest.fn(() =>
    Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockResListData),
    })
);

describe('Body Component Tests', () => {
    const renderBodyComponent = async () => {
        await act(async () => {
            render(
                <BrowserRouter>
                    <Body />
                </BrowserRouter>
            );
        });
    };

    describe('Initial Render Tests', () => {
        it('should render the body component with search bar', async () => {
            await renderBodyComponent();
            const searchButton = screen.getByRole("button", { name: "Search" });
            expect(searchButton).toBeInTheDocument();
        });
    });

    describe('Search Functionality Tests', () => {
        it('should filter restaurants when searching for "pizza"', async () => {
            await renderBodyComponent();

            // Verifying initial state
            const resCardsBeforeSearch = screen.getAllByTestId("restaurantId");
            expect(resCardsBeforeSearch).toHaveLength(20);

            // Performing search operation
            const searchButton = screen.getByRole("button", { name: "Search" });
            const searchInput = screen.getByTestId("searchInput");

            fireEvent.change(searchInput, { target: { value: "pizza" } });
            fireEvent.click(searchButton);

            // Verifying filtered results
            const resCardAfterSearch = screen.getAllByTestId("restaurantId");
            expect(resCardAfterSearch.length).toBe(2);
        });
    });

    describe('Filter Functionality Tests', () => {
        it('should filter top rated restaurants when button is clicked', async () => {
            await renderBodyComponent();

            // Verifing initial state
            const resCardBeforeFilter = screen.getAllByTestId("restaurantId");
            expect(resCardBeforeFilter).toHaveLength(20);

            // Applying filter functionality
            const topRatedButton = screen.getByRole("button", { name: "Top Rated Restaurants" });
            fireEvent.click(topRatedButton);

            // Verifying filtered results
            const resCardAfterFilter = screen.getAllByTestId("restaurantId");
            expect(resCardAfterFilter).toHaveLength(15);
        });
    });
});