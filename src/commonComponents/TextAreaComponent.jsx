// TextAreaComponent.jsx
import React, { useState } from 'react';

const TextAreaComponent = () => {
  const [text, setText] = useState('');

  return (
    <div>
      
      <textarea
        id="message"
        rows="6"
        className='w-full px-5 py-1.5 rounded border-1 border-gray-700 focus:ring-1 focus:outline-none'
        placeholder="Write your message here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p className="mt-2 text-sm text-gray-500">Characters: {text.length}</p>
    </div>
  );
};

export default TextAreaComponent;
