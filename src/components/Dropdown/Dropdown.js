import React, { useState, useRef, useEffect } from 'react';
import './Dropdown.css'; // Import CSS for styling

const Dropdown = React.memo(function Dropdown({ options, onChange, defaultValue }) {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedOption, setSelectedOption] = useState(
		options.find((option) => option.value === defaultValue) || null
	);
	const dropdownRef = useRef(null);
	const [focusedIndex, setFocusedIndex] = useState(-1);

	const handleToggle = () => {
		setIsOpen((prev) => !prev);
	};

	const handleOptionClick = (option) => {
		setSelectedOption(option);
		onChange(option.value);
		setIsOpen(false);
	};

	const handleClickOutside = (event) => {
		if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
			setIsOpen(false);
		}
	};

	const handleKeyDown = (event) => {
		if (!isOpen) {
			if (event.key === 'Enter' || event.key === ' ') {
				// Open dropdown on Enter or Space
				setIsOpen(true);
				event.preventDefault();
			}
		} else {
			if (event.key === 'ArrowDown') {
				// Navigate down
				setFocusedIndex((prev) => (prev + 1) % options.length);
				event.preventDefault();
			} else if (event.key === 'ArrowUp') {
				// Navigate up
				setFocusedIndex((prev) => (prev - 1 + options.length) % options.length);
				event.preventDefault();
			} else if (event.key === 'Enter') {
				// Select focused option
				if (focusedIndex >= 0) {
					handleOptionClick(options[focusedIndex]);
				}
				event.preventDefault();
			} else if (event.key === 'Escape') {
				// Close dropdown
				setIsOpen(false);
				event.preventDefault();
			}
		}
	};

	useEffect(() => {
		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	useEffect(() => {
		if (isOpen && focusedIndex >= 0) {
			const focusedElement = document.getElementById(`dropdown-option-${focusedIndex}`);
			if (focusedElement) {
				focusedElement.scrollIntoView({ block: 'nearest' });
			}
		}
	}, [isOpen, focusedIndex]);

	useEffect(()=>{
		console.log(options);
	},[options]);

	return (
		<div
			className="custom-dropdown"
			ref={dropdownRef}
			aria-haspopup="listbox"
			aria-expanded={isOpen}
		>
			<button
				className="custom-dropdown-selected"
				onClick={handleToggle}
				onKeyDown={handleKeyDown}
				aria-label="Dropdown"
				aria-controls="dropdown-options"
			>
				{selectedOption ? selectedOption.label : 'Select an option'}
				<span className={`custom-dropdown-arrow ${isOpen ? 'open' : ''}`}>&#9662;</span>
			</button>
			{isOpen && (
				<ul
					id="dropdown-options"
					className="custom-dropdown-options"
					role="listbox"
				>
					{options.map((option, index) => (
						<li
							key={option.value}
							id={`dropdown-option-${index}`}
							className={`custom-dropdown-option ${selectedOption && selectedOption.value === option.value ? 'selected' : ''
								} ${focusedIndex === index ? 'focused' : ''}`}
							role="option"
							aria-selected={selectedOption && selectedOption.value === option.value}
							onClick={() => handleOptionClick(option)}
							onMouseEnter={() => setFocusedIndex(index)}
						>
							{option.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
});


export default Dropdown;