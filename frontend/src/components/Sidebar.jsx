import React from 'react';

// The specific tabs and links for the CA Office (order and GIDs match user-provided list)
const SHEETS = [
  { name: "Urgent",           link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=351623706"  },
  { name: "Office Planner",   link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=183168771"  },
  { name: "Regularisation",   link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=208102550"  },
  { name: "Mattewara",        link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=474321373"  },
  { name: "Grievances",       link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=686333396"  },
  { name: "Appeals",          link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=816235755"  },
  { name: "References",       link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=836136805"  },
  { name: "Important",        link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=876289072"  },
  { name: "RTI Appeal",       link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1270371820" },
  { name: "Visits",           link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1280022435" },
  { name: "Amnesty Details",  link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1283159313" },
  { name: "Court Precedents", link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1363506601" },
  { name: "Priority",         link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1660122668" },
  { name: "Meetings",         link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=1824690235" },
  { name: "Court Cases",      link: "https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit#gid=2060764073" },
];

function Sidebar({ onSelectChat, onSelectSheet }) {
  return (
    <div className="sidebar">
      <h2>CA Office Panel</h2>
      <button 
        className="chat-btn" 
        onClick={onSelectChat}
        style={{ backgroundColor: '#e67e22', fontWeight: 'bold', marginBottom: '15px' }}
      >
        💬 Ask AI Assistant
      </button>
      
      <div style={{ borderBottom: '1px solid #7f8c8d', marginBottom: '10px' }}></div>
      <h4 style={{ margin: '0 0 10px 0', fontSize: '12px', textTransform: 'uppercase' }}>Quick Data Views</h4>

      <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {SHEETS.map((sheet) => (
          <button key={sheet.name} onClick={() => onSelectSheet(sheet)}>
            📊 {sheet.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;