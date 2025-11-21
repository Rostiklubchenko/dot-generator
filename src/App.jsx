import React, { useState, useEffect } from 'react';
import { Download, RefreshCw } from 'lucide-react';

const ShapePointsGenerator = () => {
  const [points, setPoints] = useState([]);
  const [selectedShape, setSelectedShape] = useState(9);
  const [numPoints, setNumPoints] = useState(900);
  const [shapeWidth, setShapeWidth] = useState(0.15);
  const [shapeSize, setShapeSize] = useState(0.6);
  const [yellowRatio, setYellowRatio] = useState(70);
  const [density, setDensity] = useState(2.5);
  const [borderThickness, setBorderThickness] = useState(0.05);
  
  const shapes = [
    { id: 1, name: "Коло" },
    { id: 2, name: "Квадрат" },
    { id: 3, name: "Еліпс" },
    { id: 4, name: "Прямокутник" },
    { id: 5, name: "Трикутник" },
    { id: 6, name: "Шестикутник" },
    { id: 7, name: "Зірка" },
    { id: 8, name: "Серце" },
    { id: 9, name: "Хрест" },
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
    { id: 25, name: "Змія" }
  ];
  
  const isPointInShape = (x, y, shapeId, width, size) => {
    const w = width;
    const s = size;
    
    switch(shapeId) {
      case 1: // Коло
        return Math.sqrt(x*x + y*y) < s;
      
      case 2: // Квадрат
        return Math.abs(x) < s && Math.abs(y) < s;
      
      case 3: // Еліпс
        return (x*x)/(s*s*1.5) + (y*y)/(s*s*0.8) < 1;
      
      case 4: // Прямокутник
        return Math.abs(x) < s*1.3 && Math.abs(y) < s*0.6;
      
      case 5: // Трикутник
        return y > -s && y < s*0.5 && Math.abs(x) < (s - y/2);
      
      case 6: // Шестикутник
        const angle = Math.atan2(y, x);
        const dist = Math.sqrt(x*x + y*y);
        const hexRadius = s / Math.cos(((angle * 180/Math.PI) % 60 - 30) * Math.PI/180);
        return dist < Math.abs(hexRadius);
      
      case 7: // Зірка (5-кутна)
        const starAngle = Math.atan2(y, x) + Math.PI/2;
        const starDist = Math.sqrt(x*x + y*y);
        const starSector = Math.floor((starAngle + Math.PI) / (2*Math.PI/5));
        const sectorAngle = starAngle - starSector * (2*Math.PI/5);
        const outerRadius = s;
        const innerRadius = s * 0.4;
        const currentRadius = innerRadius + (outerRadius - innerRadius) * 
          (0.5 + 0.5 * Math.cos(sectorAngle * 5));
        return starDist < currentRadius;
      
      case 8: // Серце
        const t = Math.atan2(y, x);
        const heartR = s * (1 - Math.sin(t));
        const heartDist = Math.sqrt(x*x + y*y);
        return heartDist < heartR && y < s*0.3;
      
      case 9: // Хрест
        const inVertical = Math.abs(x) < w && Math.abs(y) < s;
        const inHorizontal = Math.abs(x) < s && Math.abs(y) < w;
        return inVertical || inHorizontal;
      
      case 10: // Інь-Янь
        const yinYangDist = Math.sqrt(x*x + y*y);
        if (yinYangDist > s) return false;
        if (x > 0) {
          const topCircle = Math.sqrt(x*x + (y-s*0.5)*(y-s*0.5)) < s*0.5;
          const bottomCircle = Math.sqrt(x*x + (y+s*0.5)*(y+s*0.5)) < s*0.5;
          return !bottomCircle || topCircle;
        }
        return true;
      
      case 11: // Сніговик
        const bottom = Math.sqrt(x*x + (y+s*0.5)*(y+s*0.5)) < s*0.4;
        const middle = Math.sqrt(x*x + y*y) < s*0.3;
        const top = Math.sqrt(x*x + (y-s*0.4)*(y-s*0.4)) < s*0.2;
        return bottom || middle || top;
      
      case 12: // Смайл
        const face = Math.sqrt(x*x + y*y) < s;
        const leftEye = Math.sqrt((x+s*0.3)*(x+s*0.3) + (y-s*0.2)*(y-s*0.2)) < s*0.1;
        const rightEye = Math.sqrt((x-s*0.3)*(x-s*0.3) + (y-s*0.2)*(y-s*0.2)) < s*0.1;
        return face && !leftEye && !rightEye;
      
      case 13: // Напівмісяць
        const outerMoon = Math.sqrt(x*x + y*y) < s;
        const innerMoon = Math.sqrt((x-s*0.3)*(x-s*0.3) + y*y) < s*0.7;
        return outerMoon && !innerMoon;
      
      case 14: // Морська хвиля
        const waveY = Math.sin(x * 3) * s * 0.3;
        return Math.abs(y - waveY) < w*2 && Math.abs(x) < s;
      
      case 15: // Спіраль
        const spiralAngle = Math.atan2(y, x);
        const spiralDist = Math.sqrt(x*x + y*y);
        const spiralR = (spiralAngle + Math.PI) / (2*Math.PI) * s;
        return Math.abs(spiralDist - spiralR) < w*3;
      
      case 16: // Нескінченість
        const infAngle = Math.atan2(y, x);
        const infDist = Math.sqrt(x*x + y*y);
        const infR = s * Math.abs(Math.cos(infAngle));
        return Math.abs(infDist - infR*0.5) < w*2 && Math.abs(y) < s*0.4;
      
      case 17: // Силует людини
        const head = Math.sqrt(x*x + (y-s*0.6)*(y-s*0.6)) < s*0.15;
        const body = Math.abs(x) < w && y > 0 && y < s*0.5;
        const leftArm = Math.abs(x+s*0.3-y*0.3) < w && y > s*0.2 && y < s*0.4;
        const rightArm = Math.abs(x-s*0.3+y*0.3) < w && y > s*0.2 && y < s*0.4;
        const leftLeg = Math.abs(x+w*2-y*0.5) < w && y > -s*0.5 && y < 0;
        const rightLeg = Math.abs(x-w*2+y*0.5) < w && y > -s*0.5 && y < 0;
        return head || body || leftArm || rightArm || leftLeg || rightLeg;
      
      case 18: // Дошка для серфінгу
        const surfTop = y > -s && y < s*0.8;
        const surfWidth = s*0.2 * (1 - Math.abs(y/s));
        return surfTop && Math.abs(x) < surfWidth;
      
      case 19: // Трапеція
        const trapTop = y > 0 && y < s;
        const trapWidth = s*0.5 + (s - y) * 0.3;
        return trapTop && Math.abs(x) < trapWidth && y > -s*0.3;
      
      case 20: // Дерево
        const trunk = Math.abs(x) < w*2 && y > -s*0.5 && y < 0;
        const crown = Math.sqrt(x*x + (y-s*0.3)*(y-s*0.3)) < s*0.5;
        return trunk || crown;
      
      case 21: // Жук
        const bugBody = Math.sqrt(x*x + y*y) < s*0.4;
        const bugHead = Math.sqrt(x*x + (y-s*0.4)*(y-s*0.4)) < s*0.2;
        return bugBody || bugHead;
      
      case 22: // Шахматна дошка
        const cellX = Math.floor((x + s) / (s/4));
        const cellY = Math.floor((y + s) / (s/4));
        return Math.abs(x) < s && Math.abs(y) < s && (cellX + cellY) % 2 === 0;
      
      case 23: // Сокира
        const axeHandle = Math.abs(x) < w && y > -s && y < s*0.3;
        const axeBlade = Math.abs(x) < s*0.4 && y > s*0.3 && y < s*0.6;
        return axeHandle || axeBlade;
      
      case 24: // Ромб
        return Math.abs(x) + Math.abs(y) < s;
      
      case 25: // Змія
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
    
    // Генерація жовтих точок (всередині фігури) - подалі від межі
    let yellowAdded = 0;
    let attempts = 0;
    while (yellowAdded < yellowCount && attempts < yellowCount * 20) {
      const x = (Math.random() * 2 - 1) * 0.9;
      const y = (Math.random() * 2 - 1) * 0.9;
      
      if (isPointInShape(x, y, shapeId, width, size)) {
        // Перевірка чи точка не на межі (для чіткості)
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
    
    // Генерація синіх точок (ззовні фігури) - подалі від межі
    let blueAdded = 0;
    attempts = 0;
    while (blueAdded < blueCount && attempts < blueCount * 20) {
      const x = (Math.random() * 2 - 1) * 0.9;
      const y = (Math.random() * 2 - 1) * 0.9;
      
      if (!isPointInShape(x, y, shapeId, width, size)) {
        // Перевірка чи точка не на межі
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
      <h1 className="text-3xl font-bold text-center mb-2 text-indigo-900">
        Генератор точок для нейромережі
      </h1>
      <p className="text-center text-gray-600 mb-6">Лабораторна робота №8 • Всі варіанти (1-25)</p>
      
      {/* Вибір фігури */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Оберіть фігуру (варіант)</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2">
          {shapes.map(shape => (
            <button
              key={shape.id}
              onClick={() => setSelectedShape(shape.id)}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                selectedShape === shape.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {shape.id}
            </button>
          ))}
        </div>
        <div className="mt-3 text-center">
          <span className="text-lg font-semibold text-indigo-700">
            Варіант {selectedShape}: {currentShape?.name}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Візуалізація */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Візуалізація</h2>
          <svg width="100%" height="500" viewBox="-1.2 -1.2 2.4 2.4" className="border-2 border-gray-300 rounded bg-gray-50">
            <line x1="-1" y1="0" x2="1" y2="0" stroke="#ddd" strokeWidth="0.01" />
            <line x1="0" y1="-1" x2="0" y2="1" stroke="#ddd" strokeWidth="0.01" />
            
            {points.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x}
                cy={-point.y}
                r="0.015"
                fill={point.color}
                stroke={point.color === 'yellow' ? '#d97706' : '#1e40af'}
                strokeWidth="0.005"
                opacity="0.8"
              />
            ))}
          </svg>
          
          <div className="mt-4 flex justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-400 border-2 border-yellow-600 rounded-full"></div>
              <span>Жовті: {yellowPoints.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 border-2 border-blue-700 rounded-full"></div>
              <span>Сині: {bluePoints.length}</span>
            </div>
            <div className="font-semibold">
              Всього: {points.length}
            </div>
          </div>
        </div>
        
        {/* Налаштування */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Налаштування</h2>
            
            <div className="space-y-4">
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
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>100</span>
                  <span>2000</span>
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
                  className="w-full h-2 bg-yellow-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>30%</span>
                  <span>90%</span>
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
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Тонко</span>
                  <span>Товсто</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Розмір фігури: {shapeSize.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.3"
                  max="0.9"
                  step="0.05"
                  value={shapeSize}
                  onChange={(e) => setShapeSize(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Малий</span>
                  <span>Великий</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Розрідження синіх: {density.toFixed(1)}x
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.5"
                  value={density}
                  onChange={(e) => setDensity(parseFloat(e.target.value))}
                  className="w-full h-2 bg-blue-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Щільно</span>
                  <span>Розріджено</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Чіткість меж: {borderThickness.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.02"
                  max="0.15"
                  step="0.01"
                  value={borderThickness}
                  onChange={(e) => setBorderThickness(parseFloat(e.target.value))}
                  className="w-full h-2 bg-green-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Дуже чітко</span>
                  <span>М'яко</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ⚠️ Менше значення = чіткіші межі, але довше генерація
                </p>
              </div>
              
              <button
                onClick={regenerate}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <RefreshCw size={18} />
                Перегенерувати точки
              </button>
            </div>
          </div>
          
          {/* Завантаження */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Завантаження</h2>
            
            <div className="space-y-3">
              <button
                onClick={downloadPointsFile}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <Download size={18} />
                Завантажити {selectedShape}.points
              </button>
              
              <button
                onClick={downloadCSV}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <Download size={18} />
                Завантажити CSV
              </button>
            </div>
          </div>
          
          {/* Статистика */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Статистика</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                <div className="font-medium text-yellow-900">Жовті (клас 1)</div>
                <div className="text-2xl font-bold text-yellow-700">{yellowPoints.length}</div>
                <div className="text-xs text-yellow-600">
                  {((yellowPoints.length / points.length) * 100).toFixed(1)}%
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded border border-blue-200">
                <div className="font-medium text-blue-900">Сині (клас 2)</div>
                <div className="text-2xl font-bold text-blue-700">{bluePoints.length}</div>
                <div className="text-xs text-blue-600">
                  {((bluePoints.length / points.length) * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShapePointsGenerator;