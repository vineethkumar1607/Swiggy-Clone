import { fireEvent, render, screen, within } from "@testing-library/react"
import Header from '../components/Header';
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { appStore } from "../redux/appStore"

describe("header component", () => {
    it("should load the login button in the header component", () => {

        render(
            <Provider store={appStore}>
                <BrowserRouter>
                    <Header />
                </BrowserRouter>
            </Provider>
        )

        const loginButton = screen.getByRole("button", { name: "Login" });
        // we can also get by text but always use getbyTheRole (priority)
        // const loginButton = screen.getByText("Login");


        expect(loginButton).toBeInTheDocument()
    })
    it("should load the cart icon with 0 items in it", () => {

        render(
            <Provider store={appStore}>
                <BrowserRouter>
                    <Header />
                </BrowserRouter>
            </Provider>
        )

        // const cartIcon = screen.getByLabelText("Shopping cart")

        // expect(cartIcon).toBeInTheDocument()

        const cartLink = screen.getByRole("link", { name: /^Shopping cart/i })
        expect(cartLink).toHaveAttribute('href', '/cart')

        const cartCount = within(cartLink).getByText("0");
        // console.log(cartCount)
        expect(cartCount).toBeInTheDocument()
    })


    it("should  chnage the login button to logout", () => {
        render(
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header />
                </Provider>
            </BrowserRouter>
        )

        const loginButton = screen.getByRole("button", { name: "Login" })

        fireEvent.click(loginButton);

        const logoutButton = screen.getByRole("button", { name: "Logout" })

        expect(logoutButton).toBeInTheDocument()
    })
    it("should  render all navigation links", () => {
        render(
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header />
                </Provider>
            </BrowserRouter>
        )

        // const home = screen.getByRole("link", { name: "Home" })
        const aboutUs = screen.getByRole("link", { name: "About Us" })
        const contactUs = screen.getByRole("link", { name: "Contact Us" })
        const grocery = screen.getByRole("link", { name: "Grocery" })
        const profile = screen.getByRole("link", { name: "User profile" })
        const cart = screen.getByRole("link", { name: "Shopping cart" })

        // expect(home).toHaveAttribute("href", "/",)
        expect(aboutUs).toHaveAttribute("href", "/about",)
        expect(contactUs).toHaveAttribute("href", "/contact",)
        expect(grocery).toHaveAttribute("href", "/grocery",)
        expect(profile).toHaveAttribute("href","/profile",)
        expect(cart).toHaveAttribute("href", "/cart",)
    })
})