import { useState, useEffect, useRef } from "react";
import "./styles.css";
import { getSuggestions } from "./getSuggestions";

// We want you to build an input box which allows users to create a search easily and quickly.

// Requirements:

// - Create a well designed input box where user can type their search.
// - Display suggestions user can pick from a displayed drop down. Suggestions should be fetched and displayed while typing and also when the user focuses on the input box. The suggestions should hide on click out.
// - This fiddle contains a mock server API to generate suggestions.
// - getSuggestions API returns a promise which can get resolved or rejected at any time ranging from 0 - 200 ms.
// - Selecting suggestion should update the input text with the suggestion, and automatically add a space at the end to allow quick typing.
//

//input: hello codesandbox

//"codesandbox"

/*
🚀 Features
- Search input with real-time suggestions
- Suggestions fetched via API on typing & focus
- Dropdown list to display suggestions
- Click outside closes the dropdown
   - Clicking a suggestion:
   - Replaces last typed word
*/

const useOutsideClick = (callback) => {
  const eleRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (eleRef.current && !eleRef.current.contains(e.target)) {
        callback();
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [callback]);

  return eleRef;
};

const SuggestionItem = ({ id, value, onItemClick }) => {
  return (
    <div key={id} onClick={() => onItemClick(value)}>
      {value}
    </div>
  );
};

const SearchPage = () => {
  const [value, setValue] = useState("");
  const [showSuggestion, setShowSuggestions] = useState(false);
  const [resultArray, setResults] = useState([]);

  const onOutSideClick = () => {
    setShowSuggestions(false);
  };

  const inputBoxReff = useOutsideClick(onOutSideClick);

  const onItemClick = (itemValue) => {
    const queryArray = value.split(" ");
    queryArray[queryArray.length - 1] = itemValue;
    const newQuery = queryArray.join(" ");
    setValue(newQuery);
  };

  return (
    <div>
      <input
        className="suggestion-input-containe"
        ref={inputBoxReff}
        placeholder="type something..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          getSuggestions(e.target.value)
            .then((response) => {
              console.log(" response ::: ", response);
              setResults(response);
            })
            .catch((err) => {
              console.log(" error ::: ", err);
            });
        }}
        onFocus={() => setShowSuggestions(true)}
        // onBlur={() => setShowSuggestions(false)}
      />
      {showSuggestion && resultArray.length > 0 && (
        <div className="sug-list">
          {resultArray.map((res, index) => {
            return (
              <SuggestionItem
                id={res + index}
                value={res}
                onItemClick={onItemClick}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="App">
      <h2>Global Search</h2>
      <SearchPage />
    </div>
  );
}
