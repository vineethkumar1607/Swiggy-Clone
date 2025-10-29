import { render, waitFor, screen, fireEvent, act } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import { appStore } from "../redux/appStore";
import RestaurantMenu from "../components/RestaurantMenu";
import Header from '../components/Header'
import mock_Restaurant_Menu from "../mockData/mockResMenu.json";


// Mock any components that use useNavigate or other router hooks
// jest.mock('../components/LinkComponent', () => () => <div>Mocked Link</div>);
global.fetch = jest.fn(() =>
    Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mock_Restaurant_Menu),
    })
);

describe("RestaurantMenu Component Tests", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    const renderMenuComponent = async () => {
        const router = createMemoryRouter(
            [
                {
                    path: "/restaurants/:restaurantId",
                    element: <RestaurantMenu />,
                },
            ],
            {
                initialEntries: ["/restaurants/test-restaurant-id"],
            }
        );

        await act(async () => {
            render(
                <Provider store={appStore}>
                    <RouterProvider router={router} />
                </Provider>
            );
        });
    };

    // Helper function to get categories from mock data
    const getCategories = () =>
        mock_Restaurant_Menu.data.cards
            .map((card) => card.card?.card)  // safely access nested card.card
            .filter((category) => category?.title && category?.itemCards); // ensure it has what we need


    it("Should render all accordion headers", async () => {
        await renderMenuComponent();

        const categories = getCategories();
        await waitFor(() => {
            categories.forEach(category => {
                if (category.title) {
                    expect(screen.getByText(category.title)).toBeInTheDocument();
                }
            });
        });
    });

    it("Should display items when accordion is expanded", async () => {
        await renderMenuComponent();

        const categories = getCategories().filter(
            category => category.itemCards?.length > 0
        );

        for (const category of categories) {
            const accordionHeader = screen.getByText(category.title);
            await act(async () => {
                fireEvent.click(accordionHeader);
            });

            await waitFor(() => {
                const firstItem = category.itemCards[0].card.info;
                expect(screen.getByText(firstItem.name)).toBeInTheDocument();
            });
        }
    });

    it("should display the length of the recomended items when expanded", async () => {
        await renderMenuComponent()

        const accordionHeader = screen.getByText(/Recommended/);
        await act(async () => {
            fireEvent.click(accordionHeader)
        })
        await waitFor(async () => {
            const items = screen.getAllByTestId(/^menu-item-/);
            expect(items).toHaveLength(20);
        })
    })

    it("should add the items to the cart when clicked on the add button", async () => {
        await renderMenuComponent();

        const categories = getCategories().filter(
            category => category.itemCards?.length > 0
        );


        for (const category of categories) {
            const accordionHeader = screen.getByText("Recommended");
            await act(async () => {
                fireEvent.click(accordionHeader)
            })

            // await waitFor(() => {
            //     const items = screen.getAllByTestId(/^menu-item-/);
            //     expect(items.length).toBeGreaterThan(0)
            //     console.log(items.length)

            // })

            await waitFor(() => {
                const addButtons = screen.queryAllByRole("button", { name: "ADD" });
                expect(addButtons).toBeInTheDocument();
                console.log(addButtons.length)

            })
        }

    })
});

describe("Header and cart components test", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

   const renderMenuComponent = async () => {
        const router = createMemoryRouter(
            [
                {
                    path: "/restaurants/:restaurantId",
                    element: <RestaurantMenu />,
                },
            ],
            {
                initialEntries: ["/restaurants/test-restaurant-id"],
            }
        );

        await act(async () => {
            render(
                <Provider store={appStore}>
                    <RouterProvider router={router} />
                </Provider>
            );
        });
    };

      

    it("Should render the header and items after expansion", async () => {
        await renderMenuComponent();
        screen.debug();

        const accordionHeader = screen.getByText(/Recommended/);
        expect(accordionHeader).toBeInTheDocument();

        expect(screen.queryAllByTestId(/menu-item-/)).toHaveLength(0)

        await act(async () => {
            fireEvent.click(accordionHeader);
        })

        await waitFor(() => {
            const menuItems = screen.getAllByTestId(/menu-item-/);
            expect(menuItems.length).toBeGreaterThan(0)


        })
        await waitFor(() => {
            const addButtons = screen.getAllByRole("button", { name: /ADD/i });
            expect(addButtons.length).toBeGreaterThan(0);
        });

    });
});