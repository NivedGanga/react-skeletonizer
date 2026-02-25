import React, { useState } from 'react';
import { Skeletonizer } from 'react-skeletonizer';
import '../../src/styles/skeleton.css';
import './App.css';

/* ═══════════════════════════════════════════════════════════════════════════
   Demo Components — rendered inside Skeletonizer to show skeleton behavior
   ═══════════════════════════════════════════════════════════════════════════ */

interface DemoProps {
    loading: boolean;
}

function UserCard({ loading }: DemoProps) {
    return (
        <Skeletonizer loading={loading} shimmer borderRadius={8} duration={1.5}>
            <div className="card user-card">
                <img
                    src="https://i.pravatar.cc/80?img=12"
                    alt="avatar"
                    width={80}
                    height={80}
                    style={{ borderRadius: '50%' }}
                />
                <div className="card-body">
                    <h3>Sarah Connor</h3>
                    <p>Senior Product Designer at Acme Inc. Passionate about creating delightful user experiences and design systems.</p>
                    <button className="btn">Follow</button>
                </div>
            </div>
        </Skeletonizer>
    );
}

function ItemList({ loading }: DemoProps) {
    const items = [
        { id: 1, title: 'Build Skeletonizer Package', desc: 'Create a React skeleton loader library' },
        { id: 2, title: 'Write Documentation', desc: 'Add README with usage examples' },
        { id: 3, title: 'Publish to npm', desc: 'Version 1.0.0 release' },
    ];

    return (
        <Skeletonizer loading={loading} shimmer borderRadius={6}>
            <div className="card item-list">
                <h3>Task List</h3>
                <ul>
                    {items.map((item) => (
                        <li key={item.id} className="list-item">
                            <div className="list-item-content">
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Skeletonizer>
    );
}

function ContactForm({ loading }: DemoProps) {
    return (
        <Skeletonizer loading={loading} shimmer borderRadius={8}>
            <div className="card contact-form">
                <h3>Contact Us</h3>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" placeholder="John Doe" />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="john@example.com" />
                </div>
                <div className="form-group">
                    <label>Message</label>
                    <textarea rows={4} placeholder="Type your message here..." />
                </div>
                <button className="btn">Send Message</button>
            </div>
        </Skeletonizer>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   App
   ═══════════════════════════════════════════════════════════════════════════ */

export default function App() {
    const [loading, setLoading] = useState(true);

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1>
                        <span className="logo-icon">💀</span> react-skeletonizer
                    </h1>
                    <p className="subtitle">
                        Automatically generate animated skeleton UIs from your React component tree
                    </p>
                </div>
            </header>

            <main className="app-main">
                <div className="controls">
                    <button
                        className={`toggle-btn ${loading ? 'loading' : 'loaded'}`}
                        onClick={() => setLoading((v) => !v)}
                    >
                        {loading ? '⏳ Loading — Click to Show Content' : '✅ Loaded — Click to Show Skeleton'}
                    </button>
                </div>

                <div className="demo-grid">
                    <section className="demo-section">
                        <h2>👤 User Card</h2>
                        <UserCard loading={loading} />
                    </section>

                    <section className="demo-section">
                        <h2>📋 Item List</h2>
                        <ItemList loading={loading} />
                    </section>

                    <section className="demo-section">
                        <h2>📝 Contact Form</h2>
                        <ContactForm loading={loading} />
                    </section>

                    <section className="demo-section">
                        <h2>🎨 Custom Colors</h2>
                        <Skeletonizer
                            loading={loading}
                            shimmer
                            borderRadius={50}
                            baseColor="#3b82f6"
                            shimmerColor="#93c5fd"
                        >
                            <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <img
                                    src="https://i.pravatar.cc/80?img=5"
                                    alt="avatar"
                                    width={64}
                                    height={64}
                                    style={{ borderRadius: '50%' }}
                                />
                                <div>
                                    <h3>Dark Base, Light Shimmer</h3>
                                    <p>Prop-based color override check.</p>
                                </div>
                            </div>
                        </Skeletonizer>
                    </section>
                </div>

                <Skeletonizer loading={loading} shimmer borderRadius={8}>
                    <section className="demo-section" >
                        <h2>🔌 API Reference</h2>
                        <div className="api-table-wrapper">
                            <table className="api-table">
                                <thead>
                                    <tr>
                                        <th>Prop</th>
                                        <th>Type</th>
                                        <th>Default</th>
                                        <th>Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td><code>loading</code></td><td>boolean</td><td>—</td><td>Show skeleton or real content</td></tr>
                                    <tr><td><code>shimmer</code></td><td>boolean</td><td>true</td><td>Enable shimmer animation</td></tr>
                                    <tr><td><code>borderRadius</code></td><td>number</td><td>4</td><td>Skeleton corner radius (px)</td></tr>
                                    <tr><td><code>duration</code></td><td>number</td><td>1.5</td><td>Shimmer cycle duration (s)</td></tr>
                                    <tr><td><code>baseColor</code></td><td>string</td><td>#e0e0e0</td><td>Skeleton fill color</td></tr>
                                    <tr><td><code>shimmerColor</code></td><td>string</td><td>#f5f5f5</td><td>Shimmer highlight color</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </Skeletonizer>
            </main>

            <footer className="app-footer">
                <p>react-skeletonizer v1.0.0 • MIT License</p>
            </footer>
        </div>
    );
}
