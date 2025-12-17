import type { CSSProperties } from "react";

const firstName = 'Luis';
const lastName = 'Santiago';
const favoriteGame = ['The Legend of Zelda', 'Super Mario', 'Metroid'];
const isActive = true;
const address = {
    street: '123 Main St',
    city: 'Somewhere',
    country: 'USA'
};

const mystyle: CSSProperties = {
    backgroundColor: 'lightgray',
    padding: '10px',
    borderRadius: '5px'
};

export const MyAwesomeApp = () => {
  return (
    <div data-testid="div-app">
        <h1 data-testid="first-name-title">{ firstName }</h1>
        <h3>{ lastName }</h3>

        <p>{ isActive ? 'Active User' : 'Inactive User' }</p>

        <p className="mi-clase-favorita">{ favoriteGame.join(', ') }</p>


        <p style={ mystyle }>{ JSON.stringify(address) }</p>
    </div>
  )
}