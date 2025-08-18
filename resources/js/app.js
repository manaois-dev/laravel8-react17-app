import ReactDOM from 'react-dom';
import App from './App';

const root = document.getElementById('app');

if (root) {
    ReactDOM.render(<App />, root);
} else {
    console.error('Could not find #app to mount React.');
}
