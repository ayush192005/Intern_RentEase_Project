import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ token, onLogout, user, onOpenAddModal, darkMode, onToggleTheme }) => {
    const bg = darkMode ? '#1E1E1E' : '#FFFFFF';
    const text = darkMode ? '#F5F5F5' : '#111111';
    const border = darkMode ? '#333333' : '#EAEAEA';

    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 40px',
            backgroundColor: bg,
            color: text,
            borderBottom: `1px solid ${border}`,
            fontFamily: "'Inter', sans-serif",
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: '#F2542D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFF',
                    fontWeight: 'bold'
                }}>
                    R
                </div>
                <span style={{ fontSize: '22px', fontWeight: '800', color: text }}>RentEase</span>
            </Link>

            <nav style={{ display: 'flex', gap: '28px', fontSize: '14px', fontWeight: '500' }}>
                <Link to="/" style={{ textDecoration: 'none', color: text }}>All Catalog</Link>
                <Link to="/furniture" style={{ textDecoration: 'none', color: text }}>Furniture</Link>
                <Link to="/appliances" style={{ textDecoration: 'none', color: text }}>Appliances</Link>
                {token && <Link to="/my-bookings" style={{ textDecoration: 'none', color: text }}>My Bookings</Link>}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button
                    onClick={onToggleTheme}
                    style={{
                        padding: '6px 14px',
                        borderRadius: '16px',
                        border: `1px solid ${border}`,
                        background: darkMode ? '#333333' : '#F0F0F0',
                        color: text,
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '600'
                    }}
                >
                    {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>

                {token ? (
                    <>
                        <button
                            onClick={onOpenAddModal}
                            style={{
                                padding: '8px 18px',
                                borderRadius: '20px',
                                border: 'none',
                                background: '#F2542D',
                                color: '#FFFFFF',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: '600'
                            }}
                        >
                            + List Product
                        </button>
                        <span style={{ fontSize: '13px', color: darkMode ? '#AAA' : '#666' }}>
                            Hi, <strong>{user?.name || 'User'}</strong>
                        </span>
                        <button
                            onClick={onLogout}
                            style={{
                                padding: '6px 14px',
                                borderRadius: '16px',
                                border: `1px solid ${border}`,
                                background: darkMode ? '#2A2A2A' : '#FAFAFA',
                                color: text,
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <span style={{ fontSize: '13px', color: darkMode ? '#AAA' : '#777' }}>Sign in to rent</span>
                )}
            </div>
        </header>
    );
};

export default Navbar;