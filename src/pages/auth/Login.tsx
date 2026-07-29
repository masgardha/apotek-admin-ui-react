import {useEffect, useState} from "react";

import {showAlertGagal} from "../../utils/Swal.tsx";
import { getStorage, setStorage, STORAGE_KEY } from "../../config/LocalStorage.tsx";
import { generateCapcha } from "../../utils/Capcha.tsx";
import { postLogin } from "../../api/auth/auth.tsx";

export function Login () {
  const [username, setUsername] = useState('');
  const [pass, setPass] = useState('');
  const [capcha, setCapcha] = useState('');
  const [inputCapcha, setInputCapcha] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
    if (capcha.toLowerCase() !== inputCapcha.toLowerCase()) {
      showAlertGagal('Capcha Tidak Sesuai')
      return
    }

    let param = {
      username: username,
      password: pass
    }

    let lgn = await postLogin(param)
    if (lgn.status) {
      if (lgn.token !== undefined) {
        setStorage(STORAGE_KEY.token, lgn.token)
     
      }
    } else {
      showAlertGagal(lgn.message)
    }
  }

  async function firstLoad() {
    let tkn = getStorage(STORAGE_KEY.token)
    if (tkn !== null) {
     

      
    }
  }

  const drawCaptcha = (captchaText: string) => {
    const canvas = document.getElementById('captchaCanvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Bersihkan canvas
    ctx.clearRect(0, 0, width, height);

    // Background
    ctx.fillStyle = "#f8f8f8";
    ctx.fillRect(0, 0, width, height);

    // Garis pengganggu
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.6)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Noise titik-titik
    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.3)`;
      ctx.beginPath();
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.arc(x, y, 1, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Tulis huruf satu per satu dengan rotasi acak
    const spacing = width / (captchaText.length + 1);
    for (let i = 0; i < captchaText.length; i++) {
      const char = captchaText[i];
      const angle = (Math.random() - 0.5) * 0.5; // rotasi antara -0.25 dan 0.25 rad

      ctx.save();
      ctx.translate(spacing * (i + 1), height / 2);
      ctx.rotate(angle);
      ctx.font = `${20 + Math.random() * 10}px Arial`;
      ctx.fillStyle = `rgb(${Math.floor(Math.random()*100)}, ${Math.floor(Math.random()*100)}, ${Math.floor(Math.random()*100)})`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  };

  useEffect(() => {
    firstLoad()
    const generated = generateCapcha();
    setCapcha(generated);
    drawCaptcha(generated);
  }, []);



  return(
    <>
      <div className="row">
        <div className="col-12 text-center pt-3">
         
        </div>
      </div>
      <div className="container pt-4 d-flex align-items-center justify-content-center">

        <div className="row shadow rounded overflow-hidden w-100" style={{maxWidth: "900px"}}>
          {/* Left Side */}
          <div
            className="d-none d-lg-block col-lg-6 d-lg-block bg-login- p-0 bg-white d-flex flex-column justify-content-between">
       
          </div>

          {/* Right Side */}
          <div className="col-lg-6 p-5 bg-white p-4">
            <div className="text-center mb-4">
              <h4 className="fw-bold">Selamat Datang</h4>
              
            </div>
            <form>
              <div className="mb-3">
                <input
                  type="text"
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-control rounded-pill form-control-lg text-muted pe-5"
                  placeholder="Username"
                />
              </div>
              <div className="mb-3 position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  onChange={(e) => setPass(e.target.value)}
                  className="form-control rounded-pill form-control-lg pe-5"
                  placeholder="Password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="btn position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent me-3 p-0"
                >
                  <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} fs-5 text-secondary`}></i>
                </button>
              </div>
              <div className="mb-3">
                <div className="d-flex align-items-center gap-2">
                  <canvas className="rounded-pill" id="captchaCanvas" width="150" height="35"
                          style={{border: '1px solid #ccc'}}></canvas>
                  <button
                    type="button"
                    onClick={() => {
                      const newCap = generateCapcha();
                      setCapcha(newCap);
                      drawCaptcha(newCap);
                      setInputCapcha('');
                    }}
                    className="btn btn-sm btn-primary"
                  >
                    <i className="fw-bold bi bi-arrow-clockwise"></i>
                  </button>
                </div>
                <input
                  type="text"
                  value={inputCapcha}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleLogin();
                    }
                  }}
                  onChange={(e) => setInputCapcha(e.target.value)}
                  className="kecil form-control rounded-pill mt-3"
                  placeholder="Masukkan kode captcha di atas"
                />
              </div>
              <div className="d-grid mb-3">
                <button onClick={handleLogin} type="button" className="kecil text-white btn btn-primary rounded-pill">
                  Login
                </button>
              </div>
              <div className="text-center">
                <a href="/lupa-password" className="d-block small text-primary text-decoration-none">Lupa Password?</a>
                <a href="/registrasi" className="d-block small text-primary text-decoration-none">
                  Belum punya akun, Daftar disini
                </a>
              </div>
            </form>
          </div>

          {/* Right Mobile */}
          <div className=" col-lg-6 bg-login- d-lg-none">
           
          </div>
        </div>
      </div>
    </>
  )
}

