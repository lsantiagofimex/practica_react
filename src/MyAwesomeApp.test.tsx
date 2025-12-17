import { describe, expect, test } from "vitest";
import { render,screen } from "@testing-library/react";
import { MyAwesomeApp } from "./MyAwesomeApp";

describe("MyAwesomeApp", () => {

    test("should render firstName and lastName", () => {    
        const {container} = render(<MyAwesomeApp />);
        const h1 =  container.querySelector('h1');
    
        expect(h1?.innerHTML).toContain('Luis');
    });

    test("should render firstName and lastName - screen", () => {    
        render(<MyAwesomeApp />);
        screen.debug();

        // const h1 = screen.getByRole('heading', { 
        //     level: 1 
        // });

        const h1 = screen.getByTestId('first-name-title');

        expect(h1.innerHTML).toContain('Luis');
        
    });

    test('should match snapshot', () => {
        const {container} = render(<MyAwesomeApp />);
        expect(container).toMatchSnapshot();
    });

    test('should match snapshot - render', () => {
        render(<MyAwesomeApp />);
        expect(screen.getByTestId('div-app')).toMatchSnapshot();
    });

});