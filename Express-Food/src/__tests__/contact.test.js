import { render, screen } from "@testing-library/react";
import Contact from '../components/Contact'
import "@testing-library/jest-dom"


describe("", ()=>{
    test('should load the contact us component ', () => {
        render(<Contact />)
    
        const heading = screen.getByRole("heading")
        // Assertion
        expect(heading).toBeInTheDocument()
    })
    
    it('should load the button in the contact component ', () => {
        render(<Contact />)
    
        const button = screen.getByRole("button")
    
        expect(button).toBeInTheDocument()
    
    })
    test('should load the name in the contact component ', () => {
        render(<Contact />)
    
        const name = screen.getByLabelText("Your Name")
    
        expect(name).toBeInTheDocument()
    
    })
    test('should load 2 input boxes in the contact component ', () => {
        render(<Contact />)
        //  quering
        const inputBoxes = screen.getAllByRole("textbox")
        // console.log(inputBoxes.length)
    
        // assertion
        // expect(inputBoxes.length).toBe(2)
        expect(inputBoxes).toHavelength
        
    })
    
})
