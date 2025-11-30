import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Confirm from '../../assets/popups/Confirm/Confirm';
import Dropdown from '../../components/Dropdown/Dropdown';
import { dropdownOptions } from '../../data/data';

function Home() {
	const [activeTab, setActiveTab] = useState('Tab1');
	const [showConfirm, setShowConfirm] = useState(false);
	const [selectedOption, setSelectedOption] = useState('');
	const [headTitle, setHeadTitle] = useState('Home Page');

	const handleTabClick = (tab) => {
		setActiveTab(tab);
	};

	const handleOpenPopup = () => {
		setShowConfirm(true);
	};

	const handleConfirm = () => {
		console.log('Confirmed!');
		setShowConfirm(false);
	};

	const handleCancel = () => {
		console.log('Cancelled!');
		setShowConfirm(false);
	};
	
	const handleDropdownChange = useCallback((value) => {
		setSelectedOption(value);
		console.log('Selected:', value);
	},[]);

	const handleChangeTitle = () => {
		setHeadTitle('New Title');
	}

	useEffect(() => {
		console.log("Component re-rendered!");
	});

	return (
		<div className="container">
			<h1>{headTitle}</h1>
			<button onClick={handleChangeTitle}>Change title</button>

			<Dropdown
				options={dropdownOptions}
				onChange={handleDropdownChange}
				defaultValue=""
			/>
			<div className="tabs">
				<button
					className={`tab-button ${activeTab === 'Tab1' ? 'active' : ''}`}
					onClick={() => handleTabClick('Tab1')}
				>
					Tab 1
				</button>
				<button
					className={`tab-button ${activeTab === 'Tab2' ? 'active' : ''}`}
					onClick={() => handleTabClick('Tab2')}
				>
					Tab 2
				</button>
				<button
					className={`tab-button ${activeTab === 'Tab3' ? 'active' : ''}`}
					onClick={() => handleTabClick('Tab3')}
				>
					Tab 3
				</button>
			</div>
			<div className="tab-content">
				{activeTab === 'Tab1' && <p>This is the content for Tab 1.</p>}
				{activeTab === 'Tab2' && <p>This is the content for Tab 2.</p>}
				{activeTab === 'Tab3' && <p>This is the content for Tab 3.</p>}
			</div>
			<button onClick={handleOpenPopup}>Open Confirm Popup</button>
			<Link to="/about">
				<button>Go to About Page</button>
			</Link>
			{showConfirm && (
				<Confirm
					message="Are you sure you want to proceed?"
					onConfirm={handleConfirm}
					onCancel={handleCancel}
				/>
			)}
		</div>
	);
}

export default Home;