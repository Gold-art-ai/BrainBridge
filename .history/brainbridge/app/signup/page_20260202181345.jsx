"use client";

import React, { useState } from 'react';

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        :root { --navy-1: #0b0a5d; --navy-2: #201a8f; --accent: #3a38de; }
        * { box-sizing: border-box; }
        body, html, #__next { height: 100%; }
        .signup-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(180deg,#f6f9fb 0%, #eef4fb 100%); padding: 40px; }

        .panel { width: 100%; max-width: 1100px; display: flex; border-radius: 20px; overflow: hidden; box-shadow: 0 40px 80px rgba(16,24,40,0.08); }

        /* LEFT: form on light background */
        .left { flex: 1; background: linear-gradient(180deg,#fcfeff 0%, #f3f8ff 100%); padding: 56px 48px; }
        .brand { font-family: 'Playpen Sans', cursive; color: var(--navy-1); font-size: 28px; margin-bottom: 18px; }
        .title { font-size: 44px; font-weight: 800; color: var(--navy-1); margin-bottom: 18px; }
        .subtle { color: #6b7280; margin-bottom: 24px; }

        .form { width: 100%; }
        .field { margin-bottom: 18px; }
        .input { width: 100%; padding: 16px 18px; border-radius: 12px; border: 1px solid #e6edf6; background: #fff; font-size: 14px; outline: none; }
        .input::placeholder { color: #b8c6d9; }
        .input:focus { box-shadow: 0 8px 30px rgba(58,56,222,0.08); border-color: var(--accent); }

        .row { display: flex; gap: 16px; }
        .half { flex: 1; }

        .muted { font-size: 13px; color: #6b7280; }
        .login-link { color: var(--accent); font-weight: 600; margin-left: 6px; text-decoration: underline; cursor: pointer; }

        .cta { margin-top: 26px; display: inline-block; padding: 16px 48px; border-radius: 999px; color: #fff; font-weight: 700; background: linear-gradient(90deg, var(--navy-1), var(--accent)); border: none; cursor: pointer; box-shadow: 0 12px 30px rgba(58,56,222,0.22); }

        /* RIGHT: dark promo panel */
        .right { width: 480px; background: linear-gradient(180deg, #0b0a5d 0%, #0a0a3a 100%); color: white; padding: 48px; display: flex; flex-direction: column; justify-content: space-between; }
        .promo-card { background: #fff; color: #0b0a5d; padding: 22px; border-radius: 12px; width: 320px; box-shadow: 0 20px 50px rgba(2,6,23,0.45); }
        .promo-title { font-size: 20px; font-weight: 800; color: var(--navy-1); margin-bottom: 8px; }
        .promo-text { color: #5b6b9b; font-size: 13px; margin-bottom: 12px; }
        .learn-btn { background: linear-gradient(90deg, var(--navy-1), var(--accent)); color: white; padding: 10px 18px; border-radius: 999px; display: inline-block; font-weight: 700; }

        .big-strap { font-size: 22px; font-weight: 700; text-align: center; margin-top: 40px; color: rgba(255,255,255,0.92); }

        .dots { display:flex; gap:8px; justify-content:center; margin-top:36px; }
        .dot { width:8px;height:8px;border-radius:50%;opacity:0.6;background:rgba(255,255,255,0.6); }

        @media (max-width: 900px) { .panel { flex-direction: column; } .right { width: 100%; } }
      `}} />

      <div className="signup-wrap">
        <div className="panel">
          <div className="left">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="brand">BrainBridge</div>
                <div className="title">Create an account</div>
                <div className="subtle">A developer hub for showcasing projects and connecting with collaborators.</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="muted">Already have an account?</div>
                <div className="login-link">Login</div>
              </div>
            </div>

            <form className="form" onSubmit={(e)=>e.preventDefault()}>
              <div className="field">
                <input className="input" placeholder="Username" />
              </div>

              <div className="row">
                <div className="half field">
                  <input className="input" placeholder="First name" />
                </div>
                <div className="half field">
                  <input className="input" placeholder="Last name" />
                </div>
              </div>

              <div className="field">
                <input className="input" type="email" placeholder="E-mail" />
              </div>

              <div className="row">
                <div className="half field" style={{ position: 'relative' }}>
                  <input className="input" type={showPassword? 'text' : 'password'} placeholder="Password" />
                  <i onClick={() => setShowPassword(s=>!s)} className="fa-solid fa-eye" style={{ position: 'absolute', right: 14, top: 14, color: '#9aa6c3', cursor: 'pointer' }}></i>
                </div>
                <div className="half field" style={{ position: 'relative' }}>
                  <input className="input" type={showConfirm? 'text' : 'password'} placeholder="Confirm Password" />
                  <i onClick={() => setShowConfirm(s=>!s)} className="fa-solid fa-eye" style={{ position: 'absolute', right: 14, top: 14, color: '#9aa6c3', cursor: 'pointer' }}></i>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                <input type="checkbox" id="agree" />
                <label htmlFor="agree" className="muted">I agree to the <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Terms</span> and <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Privacy Policy</span></label>
              </div>

              <div>
                <button className="cta" type="submit">Create Account</button>
              </div>
            </form>
          </div>

          <div className="right">
            <div>
              <div className="promo-card">
                <div className="promo-title">Build. Showcase. Connect.</div>
                <div className="promo-text">A developer hub for showcasing projects and connecting with collaborators and enterprises.</div>
                <div style={{ marginTop: 10 }}>
                  <span className="learn-btn">Learn more</span>
                </div>
              </div>
            </div>

            <div>
              <div className="big-strap">A growing hub for developers</div>
              <div className="dots">
                <div className="dot"></div>
                <div className="dot" style={{ width:12, height:12, opacity:1 }}></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}