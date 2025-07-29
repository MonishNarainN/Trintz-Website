import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface NeuralNode {
  id: number;
  x: number;
  y: number;
  connections: number[];
}

interface NeuralConnection {
  from: NeuralNode;
  to: NeuralNode;
  strength: number;
}

export default function NeuralNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<NeuralNode[]>([]);
  const connectionsRef = useRef<NeuralConnection[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Generate neural network nodes
    const nodes: NeuralNode[] = [
      { id: 1, x: 20, y: 20, connections: [2, 6] },
      { id: 2, x: 40, y: 30, connections: [3, 6] },
      { id: 3, x: 60, y: 15, connections: [4, 5] },
      { id: 4, x: 30, y: 70, connections: [5, 6] },
      { id: 5, x: 70, y: 80, connections: [6] },
      { id: 6, x: 50, y: 50, connections: [] }
    ];

    // Generate connections
    const connections: NeuralConnection[] = [];
    nodes.forEach(node => {
      node.connections.forEach(connectionId => {
        const targetNode = nodes.find(n => n.id === connectionId);
        if (targetNode) {
          connections.push({
            from: node,
            to: targetNode,
            strength: Math.random() * 0.8 + 0.2
          });
        }
      });
    });

    nodesRef.current = nodes;
    connectionsRef.current = connections;
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
    >
      {/* Neural Connections */}
      <svg className="absolute inset-0 w-full h-full">
        {connectionsRef.current.map((connection, index) => (
          <motion.line
            key={index}
            x1={`${connection.from.x}%`}
            y1={`${connection.from.y}%`}
            x2={`${connection.to.x}%`}
            y2={`${connection.to.y}%`}
            stroke="url(#neural-gradient)"
            strokeWidth="2"
            opacity={connection.strength}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ 
              duration: 2, 
              delay: index * 0.2,
              repeat: Infinity,
              repeatType: 'reverse',
              repeatDelay: 1
            }}
          />
        ))}
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="hsl(186, 100%, 50%)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      {/* Neural Nodes */}
      {nodesRef.current.map((node, index) => (
        <motion.div
          key={node.id}
          className="neural-node"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.3 }}
        />
      ))}

      {/* Data Streams */}
      {[...Array(5)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-1 h-8 bg-electric rounded-full opacity-60"
          style={{
            left: `${20 + index * 15}%`,
            top: '100%'
          }}
          animate={{
            y: [0, -window.innerHeight - 32],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.6,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
}
