import { useState } from 'react';

function debounce(func, wait) {
  	let timeout;
  	return function(...args) {
   	 	clearTimeout(timeout);
   	 	timeout = setTimeout(() => func(...args), wait);
 	};
}
export const useSearchTodos = () =>{
	const [search, setSearch] = useState('');
	

	const debounceSetSearch = debounce((request)=>{
		setSearch(request);
	});
	
	const handleSearch = (event) => {
    debounceSetSearch(event.target.value);
  };

   const filteredTodos = (todos, request) => {
    if (!request || !request.trim()) {
      return todos;
    }
    
	const lowerRequest = request.toLowerCase();
    const result = [];
    
    for (let i = 0; i < todos.length; i++) {
      const item = todos[i];
      if (item.title.toLowerCase().includes(lowerRequest)) {
        result.push(item);
      }
    }

    return result;
  }

   const clearSearch = () => {
    setSearch('');
  }

  return {
    search,
    handleSearch,
    filteredTodos,
    clearSearch
  }
};

