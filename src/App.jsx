import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, Settings, Shapes, BarChart3 } from 'lucide-react';

const ShapePointsGenerator = () => {
  const [points, setPoints] = useState([]);
  const [selectedShape, setSelectedShape] = useState(9);
  const [numPoints, setNumPoints] = useState(900);
  const [shapeWidth, setShapeWidth] = useState(0.15);
  const [shapeSize, setShapeSize] = useState(0.6);
  const [yellowRatio, setYellowRatio] = useState(70);
  const [density, setDensity] = useState(2.5);
  const [borderThickness, setBorderThickness] = useState(0.05);
  const [textInput, setTextInput] = useState('HELLO');
  const [textCanvas, setTextCanvas] = useState(null);
  const [imageCanvas, setImageCanvas] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  
  const shapes = [
    { id: 1, name: "Коло" },
    { id: 2, name: "Квадрат" },
    { id: 3, name: "Еліпс" },
    { id: 4, name: "Прямокутник" },
    { id: 5, name: "Трикутник" },
    { id: 6, name: "Шестикутник" },
    { id: 7, name: "Зірка" },
    { id: 8, name: "Серце" },
    { id: 9, name: "Хрест +" },
    { id: 26, name: "Хрест ×" },
    { id: 10, name: "Інь-Янь" },
    { id: 11, name: "Сніговик" },
    { id: 12, name: "Смайл" },
    { id: 13, name: "Напівмісяць" },
    { id: 14, name: "Морська хвиля" },
    { id: 15, name: "Спіраль" },
    { id: 16, name: "Нескінченість" },
    { id: 17, name: "Силует людини" },
    { id: 18, name: "Дошка для серфінгу" },
    { id: 19, name: "Трапеція" },
    { id: 20, name: "Дерево" },
    { id: 21, name: "Жук" },
    { id: 22, name: "Шахматна дошка" },
    { id: 23, name: "Сокира" },
    { id: 24, name: "Ромб" },
    { id: 25, name: "Змія" },
    { id: 27, name: "Текст" },
    { id: 28, name: "Зображення" }
  ];
  
  useEffect(() => {
    if (selectedShape === 27 && textInput) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const canvasSize = 400;
      canvas.width = canvasSize;
      canvas.height = canvasSize;
      
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvasSize, canvasSize);
      
      ctx.fillStyle = 'black';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = Math.min(canvasSize / textInput.length * 1.5, canvasSize * 0.5);
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.fillText(textInput.toUpperCase(), canvasSize/2, canvasSize/2);
      
      setTextCanvas(canvas);
    }
  }, [selectedShape, textInput]);
  
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const canvasSize = 400;
          canvas.width = canvasSize;
          canvas.height = canvasSize;
          
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvasSize, canvasSize);
          
          const scale = Math.min(canvasSize / img.width, canvasSize / img.height) * 0.9;
          const x = (canvasSize - img.width * scale) / 2;
          const y = (canvasSize - img.height * scale) / 2;
          
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
          
          setImageCanvas(canvas);
          setUploadedImage(e.target.result);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };
  
  const isPointInShape = (x, y, shapeId, width, size) => {
    const w = width;
    const s = size;
    
    if (shapeId === 28 && imageCanvas) {
      const canvasSize = imageCanvas.width;
      const ctx = imageCanvas.getContext('2d');
      
      const pixelX = Math.floor((x + 1) / 2 * canvasSize);
      const pixelY = Math.floor((-y + 1) / 2 * canvasSize);
      
      if (pixelX < 0 || pixelX >= canvasSize || pixelY < 0 || pixelY >= canvasSize) {
        return false;
      }
      
      const imageData = ctx.getImageData(pixelX, pixelY, 1, 1);
      const brightness = (imageData.data[0] + imageData.data[1] + imageData.data[2]) / 3;
      return brightness < 128;
    }
    
    if (shapeId === 27 && textCanvas) {
      const canvasSize = textCanvas.width;
      const ctx = textCanvas.getContext('2d');
      
      const pixelX = Math.floor((x + 1) / 2 * canvasSize);
      const pixelY = Math.floor((-y + 1) / 2 * canvasSize);
      
      if (pixelX < 0 || pixelX >= canvasSize || pixelY < 0 || pixelY >= canvasSize) {
        return false;
      }
      
      const imageData = ctx.getImageData(pixelX, pixelY, 1, 1);
      return imageData.data[0] < 128;
    }
    
    switch(shapeId) {
      case 1:
        return Math.sqrt(x*x + y*y) < s;
      
      case 2:
        return Math.abs(x) < s && Math.abs(y) < s;
      
      case 3:
        return (x*x)/(s*s*1.5) + (y*y)/(s*s*0.8) < 1;
      
      case 4: 
        return Math.abs(x) < s*1.3 && Math.abs(y) < s*0.6;
      
      case 5: 
        return y > -s && y < s*0.5 && Math.abs(x) < (s - y/2);
      
      case 6: 
        const angle = Math.atan2(y, x);
        const dist = Math.sqrt(x*x + y*y);
        const hexRadius = s / Math.cos(((angle * 180/Math.PI) % 60 - 30) * Math.PI/180);
        return dist < Math.abs(hexRadius);
      
      case 7: 
        const starAngle = Math.atan2(y, x) + Math.PI/2;
        const starDist = Math.sqrt(x*x + y*y);
        const starSector = Math.floor((starAngle + Math.PI) / (2*Math.PI/5));
        const sectorAngle = starAngle - starSector * (2*Math.PI/5);
        const outerRadius = s;
        const innerRadius = s * 0.4;
        const currentRadius = innerRadius + (outerRadius - innerRadius) * 
          (0.5 + 0.5 * Math.cos(sectorAngle * 5));
        return starDist < currentRadius;
      
      case 8:
        const t = Math.atan2(y, x);
        const heartR = s * (1 - Math.sin(t));
        const heartDist = Math.sqrt(x*x + y*y);
        return heartDist < heartR && y < s*0.3;
      
      case 9:
        const inVertical = Math.abs(x) < w && Math.abs(y) < s;
        const inHorizontal = Math.abs(x) < s && Math.abs(y) < w;
        return inVertical || inHorizontal;
      
      case 26: 
        const diagLine1 = Math.abs(x - y) < w*2 && Math.abs(x) < s && Math.abs(y) < s;
        const diagLine2 = Math.abs(x + y) < w*2 && Math.abs(x) < s && Math.abs(y) < s;
        return diagLine1 || diagLine2;
      
      case 10:
        const yinYangDist = Math.sqrt(x*x + y*y);
        if (yinYangDist > s) return false;
        if (x > 0) {
          const topCircle = Math.sqrt(x*x + (y-s*0.5)*(y-s*0.5)) < s*0.5;
          const bottomCircle = Math.sqrt(x*x + (y+s*0.5)*(y+s*0.5)) < s*0.5;
          return !bottomCircle || topCircle;
        }
        return true;
      
      case 11:
        const bottom = Math.sqrt(x*x + (y+s*0.5)*(y+s*0.5)) < s*0.4;
        const middle = Math.sqrt(x*x + y*y) < s*0.3;
        const top = Math.sqrt(x*x + (y-s*0.4)*(y-s*0.4)) < s*0.2;
        return bottom || middle || top;
      
      case 12:
        const face = Math.sqrt(x*x + y*y) < s;
        const leftEye = Math.sqrt((x+s*0.3)*(x+s*0.3) + (y-s*0.2)*(y-s*0.2)) < s*0.1;
        const rightEye = Math.sqrt((x-s*0.3)*(x-s*0.3) + (y-s*0.2)*(y-s*0.2)) < s*0.1;
        return face && !leftEye && !rightEye;
      
      case 13:
        const outerMoon = Math.sqrt(x*x + y*y) < s;
        const innerMoon = Math.sqrt((x-s*0.3)*(x-s*0.3) + y*y) < s*0.7;
        return outerMoon && !innerMoon;
      
      case 14: 
        const waveY = Math.sin(x * 3) * s * 0.3;
        return Math.abs(y - waveY) < w*2 && Math.abs(x) < s;
      
      case 15: 
        const spiralAngle = Math.atan2(y, x);
        const spiralDist = Math.sqrt(x*x + y*y);
        const spiralR = (spiralAngle + Math.PI) / (2*Math.PI) * s;
        return Math.abs(spiralDist - spiralR) < w*3;
      
      case 16: 
        const infAngle = Math.atan2(y, x);
        const infDist = Math.sqrt(x*x + y*y);
        const infR = s * Math.abs(Math.cos(infAngle));
        return Math.abs(infDist - infR*0.5) < w*2 && Math.abs(y) < s*0.4;
      
      case 17: 
        const head = Math.sqrt(x*x + (y-s*0.6)*(y-s*0.6)) < s*0.15;
        const body = Math.abs(x) < w && y > 0 && y < s*0.5;
        const leftArm = Math.abs(x+s*0.3-y*0.3) < w && y > s*0.2 && y < s*0.4;
        const rightArm = Math.abs(x-s*0.3+y*0.3) < w && y > s*0.2 && y < s*0.4;
        const leftLeg = Math.abs(x+w*2-y*0.5) < w && y > -s*0.5 && y < 0;
        const rightLeg = Math.abs(x-w*2+y*0.5) < w && y > -s*0.5 && y < 0;
        return head || body || leftArm || rightArm || leftLeg || rightLeg;
      
      case 18: 
        const surfTop = y > -s && y < s*0.8;
        const surfWidth = s*0.2 * (1 - Math.abs(y/s));
        return surfTop && Math.abs(x) < surfWidth;
      
      case 19: 
        const trapTop = y > 0 && y < s;
        const trapWidth = s*0.5 + (s - y) * 0.3;
        return trapTop && Math.abs(x) < trapWidth && y > -s*0.3;
      
      case 20: 
        const trunk = Math.abs(x) < w*2 && y > -s*0.5 && y < 0;
        const crown = Math.sqrt(x*x + (y-s*0.3)*(y-s*0.3)) < s*0.5;
        return trunk || crown;
      
      case 21: 
        const bugBody = Math.sqrt(x*x + y*y) < s*0.4;
        const bugHead = Math.sqrt(x*x + (y-s*0.4)*(y-s*0.4)) < s*0.2;
        return bugBody || bugHead;
      
      case 22: 
        const cellX = Math.floor((x + s) / (s/4));
        const cellY = Math.floor((y + s) / (s/4));
        return Math.abs(x) < s && Math.abs(y) < s && (cellX + cellY) % 2 === 0;
      
      case 23: 
        const axeHandle = Math.abs(x) < w && y > -s && y < s*0.3;
        const axeBlade = Math.abs(x) < s*0.4 && y > s*0.3 && y < s*0.6;
        return axeHandle || axeBlade;
      
      case 24: 
        return Math.abs(x) + Math.abs(y) < s;
      
      case 25: 
        const snakeAngle = Math.atan2(y, x) * 2;
        const snakeDist = Math.sqrt(x*x + y*y);
        const snakeR = s * (0.5 + 0.3 * Math.sin(snakeAngle * 3));
        return Math.abs(snakeDist - snakeR*0.5) < w*3;
      
      default:
        return Math.sqrt(x*x + y*y) < s;
    }
  };
  
  const generateShapePoints = (n, shapeId, width, size, yellowPercent, dens, borderThick) => {
    const newPoints = [];
    const yellowCount = Math.floor(n * yellowPercent / 100);
    const blueCount = n - yellowCount;
    
    let yellowAdded = 0;
    let attempts = 0;
    while (yellowAdded < yellowCount && attempts < yellowCount * 20) {
      const x = (Math.random() * 2 - 1) * 0.9;
      const y = (Math.random() * 2 - 1) * 0.9;
      
      if (isPointInShape(x, y, shapeId, width, size)) {
        let onBorder = false;
        for (let dx = -borderThick; dx <= borderThick; dx += borderThick/2) {
          for (let dy = -borderThick; dy <= borderThick; dy += borderThick/2) {
            if (isPointInShape(x + dx, y + dy, shapeId, width, size) !== 
                isPointInShape(x, y, shapeId, width, size)) {
              onBorder = true;
              break;
            }
          }
          if (onBorder) break;
        }
        
        if (!onBorder) {
          newPoints.push({ x, y, color: 'yellow', class: 1 });
          yellowAdded++;
        }
      }
      attempts++;
    }
    
    let blueAdded = 0;
    attempts = 0;
    while (blueAdded < blueCount && attempts < blueCount * 20) {
      const x = (Math.random() * 2 - 1) * 0.9;
      const y = (Math.random() * 2 - 1) * 0.9;
      
      if (!isPointInShape(x, y, shapeId, width, size)) {
        let onBorder = false;
        for (let dx = -borderThick; dx <= borderThick; dx += borderThick/2) {
          for (let dy = -borderThick; dy <= borderThick; dy += borderThick/2) {
            if (isPointInShape(x + dx, y + dy, shapeId, width, size) !== 
                isPointInShape(x, y, shapeId, width, size)) {
              onBorder = true;
              break;
            }
          }
          if (onBorder) break;
        }
        
        if (!onBorder && Math.random() < (1 / dens)) {
          newPoints.push({ x, y, color: 'blue', class: 2 });
          blueAdded++;
        }
      }
      attempts++;
    }
    
    return newPoints;
  };
  
  useEffect(() => {
    setPoints(generateShapePoints(numPoints, selectedShape, shapeWidth, shapeSize, yellowRatio, density, borderThickness));
  }, [numPoints, selectedShape, shapeWidth, shapeSize, yellowRatio, density, borderThickness]);
  
  const regenerate = () => {
    setPoints(generateShapePoints(numPoints, selectedShape, shapeWidth, shapeSize, yellowRatio, density, borderThickness));
  };
  
  const downloadPointsFile = () => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
    
    let content = `; Training data for neural network\n`;
    content += `; Sharky Neural Network 0.9 beta\n`;
    content += `; Copyright © 2009 SharkTime Software http://www.sharktime.com/\n`;
    content += `; Created:\t${dateStr}\n`;
    content += `; Inputs:\t2\n`;
    content += `; Outputs:\t1/2\n`;
    content += `; Points:\t${points.length}\n`;
    
    points.forEach(point => {
      content += `${point.x.toFixed(6)}\t${point.y.toFixed(6)}\t${point.class}\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedShape}.points`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const downloadCSV = () => {
    let content = 'x,y,color,class\n';
    points.forEach(point => {
      content += `${point.x},${point.y},${point.color},${point.class}\n`;
    });
    
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shape_${selectedShape}_points.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const yellowPoints = points.filter(p => p.color === 'yellow');
  const bluePoints = points.filter(p => p.color === 'blue');
  
  const currentShape = shapes.find(s => s.id === selectedShape);
  
  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg">
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Оберіть фігуру</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2">
          {shapes.map(shape => (
            <button
              key={shape.id}
              onClick={() => setSelectedShape(shape.id)}
              className={`shape-button px-4 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedShape === shape.id
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              {shape.id}
            </button>
          ))}
        </div>
        <div className="text-center">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Варіант {selectedShape}: {currentShape?.name}
          </span>
        </div>
        {selectedShape === 27 && (
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Введіть текст (латиниця або кирилиця):
            </label>
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Наприклад: HELLO або ПРИВІТ"
              maxLength={15}
              className="w-full px-4 py-3 rounded-xl border-2 border-indigo-300 focus:border-indigo-500 focus:outline-none text-center text-xl font-bold uppercase"
            />
            <p className="text-xs text-gray-500 mt-1 text-center">
              Максимум 15 символів
            </p>
          </div>
        )}
        {selectedShape === 28 && (
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Завантажте чорно-біле зображення:
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-4 py-3 rounded-xl border-2 border-indigo-300 focus:border-indigo-500 focus:outline-none text-sm"
            />
            <p className="text-xs text-gray-500 mt-1 text-center">
              Чорні області = жовті точки, білі = сині точки
            </p>
            {uploadedImage && (
              <div className="mt-3 flex justify-center">
                <img src={uploadedImage} alt="Завантажене" className="max-h-32 rounded-lg border-2 border-gray-300" />
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="main-grid grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="shape-card p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
            <BarChart3 size={24} className="text-green-500" />
            Візуалізація точок
          </h2>
          <div className="visualization-container bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
            <svg 
              width="100%" 
              height="500" 
              viewBox="-1.2 -1.2 2.4 2.4" 
              className="visualization-svg rounded-lg bg-white border-2 border-gray-200"
            >
              <defs>
                <pattern id="grid" width="0.1" height="0.1" patternUnits="userSpaceOnUse">
                  <path d="M 0.1 0 L 0 0 0 0.1" fill="none" stroke="#e5e7eb" strokeWidth="0.005"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <line x1="-1" y1="0" x2="1" y2="0" stroke="#9ca3af" strokeWidth="0.008" />
              <line x1="0" y1="-1" x2="0" y2="1" stroke="#9ca3af" strokeWidth="0.008" />
                {points.map((point, idx) => (
                <circle
                  key={idx}
                  cx={point.x}
                  cy={-point.y}
                  r="0.015"
                  fill={point.color}
                  stroke={point.color === 'yellow' ? '#d97706' : '#1e40af'}
                  strokeWidth="0.005"
                  opacity="0.85"
                  className="point-circle"
                />
              ))}
            </svg>
            
            <div className="stats-grid grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center justify-center gap-3 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="w-6 h-6 bg-yellow-400 border-2 border-yellow-600 rounded-full shadow-sm"></div>
                <div>
                  <div className="font-bold text-yellow-900">{yellowPoints.length}</div>
                  <div className="text-sm text-yellow-700">Жовті (клас 1)</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="w-6 h-6 bg-blue-500 border-2 border-blue-700 rounded-full shadow-sm"></div>
                <div>
                  <div className="font-bold text-blue-900">{bluePoints.length}</div>
                  <div className="text-sm text-blue-700">Сині (клас 2)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="shape-card p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
              <Settings size={24} className="text-blue-500" />
              Налаштування генерації
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Кількість точок: {numPoints}
                </label>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="100"
                  value={numPoints}
                  onChange={(e) => setNumPoints(parseInt(e.target.value))}
                  className="slider-track w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Жовтих точок: {yellowRatio}%
                </label>
                <input
                  type="range"
                  min="30"
                  max="90"
                  step="5"
                  value={yellowRatio}
                  onChange={(e) => setYellowRatio(parseInt(e.target.value))}
                  className="slider-track slider-yellow w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Товщина/деталі: {shapeWidth.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.08"
                  max="0.4"
                  step="0.02"
                  value={shapeWidth}
                  onChange={(e) => setShapeWidth(parseFloat(e.target.value))}
                  className="slider-track w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Розмір фігури: <span className="text-gray-600">{shapeSize.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0.3"
                  max="0.9"
                  step="0.05"
                  value={shapeSize}
                  onChange={(e) => setShapeSize(parseFloat(e.target.value))}
                  className="slider-track w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                   Розрідження синіх: <span className="text-blue-600">{density.toFixed(1)}x</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.5"
                  value={density}
                  onChange={(e) => setDensity(parseFloat(e.target.value))}
                  className="slider-track slider-blue w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Чіткість меж: <span className="text-green-600">{borderThickness.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0.000001"
                  max="0.15"
                  step="0.01"
                  value={borderThickness}
                  onChange={(e) => setBorderThickness(parseFloat(e.target.value))}
                  className="slider-track slider-green w-full h-3 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Менше значення = чіткіші межі, але довше генерація
                </p>
              </div>
              
              <button
                onClick={regenerate}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 shape-button"
              >
                <RefreshCw size={20} />
                Перегенерувати точки
              </button>
            </div>
          </div>
          <div className="shape-card p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
              <Download size={24} className="text-green-500" />
              Завантаження даних
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={downloadPointsFile}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 shape-button"
              >
                <Download size={20} />
                Завантажити {selectedShape}.points
              </button>
              
              <button
                onClick={downloadCSV}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 shape-button"
              >
                <Download size={20} />
                Завантажити CSV
              </button>
            </div>
          </div>
          <div className="shape-card p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
              <BarChart3 size={24} className="text-purple-500" />
              Статистика даних
            </h2>
            <div className="stats-grid grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-4 rounded-xl border border-yellow-200 shadow-sm">
                <div className="font-bold text-yellow-900 text-lg">Жовті (клас 1)</div>
                <div className="text-3xl font-bold text-yellow-700 mt-2">{yellowPoints.length}</div>
                <div className="text-sm text-yellow-600 font-medium mt-1">
                  {points.length > 0 ? ((yellowPoints.length / points.length) * 100).toFixed(1) : 0}%
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-4 rounded-xl border border-blue-200 shadow-sm">
                <div className="font-bold text-blue-900 text-lg">Сині (клас 2)</div>
                <div className="text-3xl font-bold text-blue-700 mt-2">{bluePoints.length}</div>
                <div className="text-sm text-blue-600 font-medium mt-1">
                  {points.length > 0 ? ((bluePoints.length / points.length) * 100).toFixed(1) : 0}%
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-gradient-to-r from-gray-50 to-slate-100 rounded-lg border border-gray-200">
              <div className="text-center font-semibold text-gray-800">
                Всього точок: <span className="text-indigo-600 text-xl">{points.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShapePointsGenerator;