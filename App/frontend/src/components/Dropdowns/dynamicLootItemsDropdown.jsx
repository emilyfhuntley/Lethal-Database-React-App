import React, { useState } from 'react';


function Dropdown() {
    const [showContent, setShowContent] = useState(false);
    const [items, setItems] = useState([
        { id: 'airhorn', name: 'Airhorn', quantity: 1, checked: false },
        { id: 'bottles', name: 'Bottles', quantity: 1, checked: false },
        { id: 'shotgun', name: 'Shotgun', quantity: 1, checked: false }
    ]);
    const [selectedItems, setSelectedItems] = useState('');

    const toggleContent = () => setShowContent(!showContent);

    const handleClickOutside = (event) => {
        if (!event.target.classList.contains('list')) {
            setShowContent(false);
        }
    };

    const handleCheckboxChange = (index) => {
        const newItems = [...items];
        newItems[index].checked = !newItems[index].checked;
        setItems(newItems);
        calculateItems(newItems);
    };

    const handleQuantityChange = (index, quantity) => {
        const newItems = [...items];
        newItems[index].quantity = quantity;
        setItems(newItems);
        calculateItems(newItems);
    };

    const calculateItems = (items) => {
        const selected = items.filter(item => item.checked)
                              .map(item => `${item.quantity} x ${item.name}`)
                              .join(', ');
        setSelectedItems(selected);
    };

    return (
        <div className="dropdown" onClick={handleClickOutside}>
            <p>Click on the below text field:</p>
            <input type="text" id="droptxt" className="list" value={selectedItems} readOnly onClick={toggleContent} />
            {showContent && (
                <div id="content" className="content">
                    {items.map((item, index) => (
                        <div key={item.id} className="list">
                            <input
                                type="checkbox"
                                id={item.id}
                                className="list"
                                value={item.name}
                                checked={item.checked}
                                onChange={() => handleCheckboxChange(index)}
                            />
                            <label htmlFor={item.id} className="list">{item.name}</label>
                            <input
                                type={item.checked ? 'number' : 'hidden'}
                                className="list quantity"
                                min="1"
                                value={item.quantity}
                                onChange={e => handleQuantityChange(index, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dropdown;