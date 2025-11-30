import React, { useState,useCallback } from 'react';
import { Link } from 'react-router-dom';
import Dropdown from '../../components/Dropdown/Dropdown';
import { dropdownOptions } from '../../data/data';

function About() {
	const [selectedOption, setSelectedOption] = useState('');

	const handleDropdownChange = useCallback((value) => {
		setSelectedOption(value);
		console.log('Selected:', value);
	}, []);

	return (
		<div className="container">
			<h1>About Page</h1>
			<Dropdown
				options={dropdownOptions}
				onChange={handleDropdownChange}
				defaultValue=""
			/>
			<p>Selected Option: {selectedOption}</p>
			<Link to="/">
			Go to Home Page
			</Link>
		</div>
	);
}

export default About;