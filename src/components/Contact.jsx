import { useState } from 'react';
import { useContactsStore } from '../store/store';
import './contact.scss';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const { contacts, addContact, removeContact } = useContactsStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    addContact({ id: Date.now(), name, phone });
    setName('');
    setPhone('');
  };

  return (
    <div className="contact-container">
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Телефон"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
        <button type="submit">Добавить</button>
      </form>

      <ul className="contact-list">
        {contacts.map(contact => (
          <li key={contact.id} className="contact-item">
            {contact.name} - {contact.phone}
            <button onClick={() => removeContact(contact.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
