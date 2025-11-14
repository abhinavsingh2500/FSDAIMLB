import React from 'react';
import ReactDOM from 'react-dom/client';

const parent = document.getElementById('parent');


const h2 = React.createElement(
  "h2",
  { style: { backgroundColor: 'brown', color: 'white', textAlign: 'center' } },
  "ABES Engineering College"
);

const li1 = React.createElement('li', {}, "Java");
const li2 = React.createElement('li', {}, "Python");
const li3 = React.createElement('li', {}, "React");

const ul = React.createElement('ul', { style: { backgroundColor: 'cyan' } }, li1, li2, li3);

const pic = React.createElement('img', {
  src: 'https://www.flexjobs.com/blog/wp-content/uploads/2022/06/07130847/How-to-Put-Your-Work-Samples-Online.jpg',
  style: { height: '200px', width: '200px', borderRadius: '50%' }
});

const myname = React.createElement('h1', {}, "ABHINAV SINGH");

const header = React.createElement('div', { style: { display: 'flex', gap: '200px', alignItems: 'center' } }, pic, myname);

const wrapper = React.createElement("div", {}, h2, header, ul);

const h21 = <h2>Hi, I’m using JSX</h2>;
const ul1 = (
  <ul>
    <li>React</li>
    <li>Java Programming</li>
  </ul>
);

const wrapper1 = (
  <>
    {h21}
    {ul1}
  </>
);

const root = ReactDOM.createRoot(parent);


root.render(wrapper1);
