import './App.css';
import Contacts from './Contact';
import ContactData from './ContactData';
import Star from './Star';
function App() {
  const contactList = ContactData.map((contact, index) => <Contacts key={index} {...contact}/>)
  return (
    <div className="App">
     {contactList}
    </div>
  );
}

export default App;
