import { describe, expect, test } from "vitest";
import { ItemCounter } from "./itemCounter";
import { fireEvent, render,screen } from "@testing-library/react";

describe("ItemCounter Component", () => {
    test("should render with default values", () => {

        const name = "Test Item";
        render(<ItemCounter name={name} />);
        
        expect( screen.getByText(name) ).toBeDefined();
        expect( screen.getByText(name) ).not.toBeNull();
    })

    test("should render with custom quantity", () => {

        const name = "Test Item";
        const quantity = 10;

        render(<ItemCounter name={name} quantity={quantity} />);
        
        expect( screen.getByText(quantity) ).toBeDefined();
    })

    test("should render with quantity in red when quantity is 1", () => {
        render(<ItemCounter name="Test Item" quantity={1} />);
        const [buttonAdd] = screen.getAllByRole('button');

        fireEvent.click( buttonAdd );
        expect( screen.getByText('2') ).toBeDefined();
    })

    test("should decrease count when -1 button is pressed", () => {
        const quantity = 5;
        render(<ItemCounter name="Test Item" quantity={quantity} />);
        const [, buttonSubtract] = screen.getAllByRole('button');

        fireEvent.click( buttonSubtract );
        expect( screen.getByText('4') ).toBeDefined();

    });

    test("should decrease count when -1 button is pressed and quantity is 1", () => {
        const quantity = 1;
        render(<ItemCounter name="Test Item" quantity={quantity} />);
        const [, buttonSubtract] = screen.getAllByRole('button');

        fireEvent.click( buttonSubtract );
        expect( screen.getByText('1') ).toBeDefined();

    });

    test("should change to red when count is 1", () => {
        const quantity = 1;
        const name = "Test Item";
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        expect( itemText.style.color ).toBe('red');

    });
    
    test("should change to black when count is greater than 1", () => {
        const quantity = 2;
        const name = "Test Item";
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        expect( itemText.style.color ).toBe('black');

    });


});