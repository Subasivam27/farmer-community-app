import React, { useState } from 'react';

const CommunityPage = () => {
  // Sample data for groups
  const groups = [
    { id: 1, name: 'Crop Farming', description: 'Discuss crop cultivation and tips', lastMessage: 'How to improve soil health?' },
    { id: 2, name: 'Livestock', description: 'Share livestock care advice', lastMessage: 'Best feed for chickens?' },
    { id: 3, name: 'Weather Updates', description: 'Stay updated on weather forecasts', lastMessage: 'Rain expected tomorrow' },
  ];

  // Sample announcements
  const announcements = [
    { id: 1, message: 'New farming subsidy available! Check local govt site.', timestamp: '2 hours ago' },
    { id: 2, message: 'Weather alert: Heavy rain expected in the region.', timestamp: '1 day ago' },
  ];

  // State for selected group and messages
  const [selectedGroup, setSelectedGroup] = useState(groups[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Welcome to the Crop Farming group!', sender: 'Admin', timestamp: '10:00 AM' },
    { id: 2, text: 'Any tips for pest control?', sender: 'Farmer1', timestamp: '10:05 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        text: newMessage,
        sender: 'You',
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      <div style={{ width: '30%', borderRight: '1px solid #ddd', padding: '10px' }}>
        {/* Community Header */}
        <div style={{ marginBottom: '20px' }}>
          <h2>Farmers Community</h2>
          <p>A place for farmers to connect and share knowledge.</p>
        </div>

        {/* Announcements */}
        <div style={{ marginBottom: '20px' }}>
          <h3>Announcements</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {announcements.map(ann => (
              <li key={ann.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #eee', borderRadius: '5px' }}>
                <p>{ann.message}</p>
                <small>{ann.timestamp}</small>
              </li>
            ))}
          </ul>
        </div>

        {/* Groups */}
        <div>
          <h3>Groups</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {groups.map(group => (
              <li
                key={group.id}
                onClick={() => setSelectedGroup(group)}
                style={{
                  padding: '10px',
                  marginBottom: '5px',
                  border: '1px solid #eee',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  backgroundColor: selectedGroup.id === group.id ? '#e3f2fd' : '#fff',
                }}
              >
                <strong>{group.name}</strong>
                <p style={{ margin: '5px 0', fontSize: '14px' }}>{group.description}</p>
                <small>{group.lastMessage}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Chat Header */}
        <div style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
          <h3>{selectedGroup.name}</h3>
          <p>{selectedGroup.description}</p>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, padding: '10px', overflowY: 'auto' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ marginBottom: '10px' }}>
              <strong>{msg.sender}:</strong> {msg.text}
              <small style={{ marginLeft: '10px', color: '#666' }}>{msg.timestamp}</small>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div style={{ padding: '10px', borderTop: '1px solid #ddd', display: 'flex' }}>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button onClick={handleSendMessage} style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: '#25d366', color: '#fff', border: 'none', borderRadius: '5px' }}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
