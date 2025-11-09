import { useState, useEffect, useCallback } from 'react';
import { graphAPI } from '../services/api';
import toast from 'react-hot-toast';
import ForceGraph2D from 'react-force-graph-2d';

const GraphView = () => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    // Set graph dimensions based on window size
    const updateDimensions = () => {
      setDimensions({
        width: Math.min(window.innerWidth - 100, 1200),
        height: Math.min(window.innerHeight - 200, 800),
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const fetchGraph = async () => {
    try {
      setLoading(true);
      const response = await graphAPI.getGraph();
      const data = response.data;

      // Transform data for react-force-graph
      const nodes = data.nodes.map((node) => ({
        id: node.id,
        name: node.username,
        popularity: node.popularityScore || 0,
      }));

      // Create links from friendships
      const links = [];
      data.nodes.forEach((node) => {
        if (node.Friends && node.Friends.length > 0) {
          node.Friends.forEach((friend) => {
            // Avoid duplicate links (friendships are bidirectional)
            if (!links.find((l) => l.source === friend.id && l.target === node.id)) {
              links.push({
                source: node.id,
                target: friend.id,
              });
            }
          });
        }
      });

      setGraphData({ nodes, links });
    } catch (error) {
      toast.error('Failed to fetch graph data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraph();
  }, []);

  const handleNodeClick = useCallback((node) => {
    toast.success(`User: ${node.name} (Popularity: ${node.popularity.toFixed(1)})`);
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-600 text-lg">Loading graph...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Network Graph</h1>
        <button
          onClick={fetchGraph}
          className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors"
        >
          Refresh Graph
        </button>
      </div>

      {graphData.nodes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No graph data available</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-4 overflow-hidden">
          <div className="flex justify-center">
            <ForceGraph2D
              graphData={graphData}
              nodeLabel={(node) => `${node.name}`}
              nodeColor={(node) => {
                // Color nodes based on popularity
                const maxPopularity = Math.max(...graphData.nodes.map((n) => n.popularity), 1);
                const intensity = node.popularity / maxPopularity;
                return `rgba(59, 130, 246, ${0.5 + intensity * 0.5})`; // Blue gradient
              }}
              nodeVal={(node) => {
                // Node size based on popularity
                return 5 + (node.popularity || 0) * 2;
              }}
              linkColor={() => 'rgba(150, 150, 150, 0.5)'}
              onNodeClick={handleNodeClick}
              width={dimensions.width}
              height={dimensions.height}
              cooldownTicks={100}
              onEngineStop={() => console.log('Graph layout stabilized')}
            />
          </div>
          <div className="mt-4 text-center text-sm text-gray-600">
            <p>Nodes: {graphData.nodes.length} | Links: {graphData.links.length}</p>
            <p className="mt-2">Click on a node to see user details</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphView;

