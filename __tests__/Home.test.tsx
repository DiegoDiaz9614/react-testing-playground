import {render, screen} from '@testing-library/react';
import Home from '@/app/page'

//KEY WORDS THAT I CAN USE FOR TESTS
//** “To get started, edit the page.tsx file.”
//“Looking for a starting point…”
//“Templates”
//“Learning”
//“Documentation”
//“Deploy Now”

describe('Home', () => {
    it('should have Docs text', () => {
        render(<Home />); // ARRANGE

        const myElem = screen.getByText(/documentation/i); // ACT

        expect(myElem).toBeInTheDocument(); // ASSERT
    })

        it('should contain the "templates"', () => {
        render(<Home />); // ARRANGE

        const myElem = screen.getByText(/templates/i); // ACT

        expect(myElem).toBeInTheDocument(); // ASSERT
    })

            it('should have a heading', () => {
        render(<Home />); // ARRANGE

        const myElem = screen.getByRole('heading', {
            name: /to get started, edit the page\.tsx file\./i
        }); // ACT

        expect(myElem).toBeInTheDocument(); // ASSERT
    })
})
