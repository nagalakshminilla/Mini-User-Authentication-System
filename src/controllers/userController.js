const { supabase } = require('../config/supabase');

const getProfile = async (req, res) => {
    try {
        const { name } = req.query;
        
        // Fetch user by name (assuming names are unique or we want first match)
        const { data: user, error } = await supabase
            .from('users')
            .select('id, name, email, age, location, created_at')
            .eq('name', name)
            .single();
        
        if (error) {
            if (error.code === 'PGRST116') { // No rows returned
                return res.status(404).json({
                    error: 'User not found'
                });
            }
            throw error;
        }
        
        if (!user) {
            return res.status(404).json({
                error: 'User not found'
            });
        }
        
        res.status(200).json(user);
        
    } catch (error) {
        console.error('Profile fetch error:', error);
        
        res.status(500).json({
            error: 'Internal server error while fetching profile'
        });
    }
};

module.exports = { getProfile };