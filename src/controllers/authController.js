const bcrypt = require('bcrypt');
const { supabaseAdmin } = require('../config/supabase');

const signup = async (req, res) => {
    try {
        const { name, email, age, location, password } = req.body;
        
        // Check if email already exists
        const { data: existingUser, error: checkError } = await supabaseAdmin
            .from('users')
            .select('email')
            .eq('email', email)
            .single();
        
        if (existingUser) {
            return res.status(409).json({
                error: 'Email already registered'
            });
        }
        
        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        // Insert user into Supabase
        const { data, error } = await supabaseAdmin
            .from('users')
            .insert([
                {
                    name,
                    email,
                    age,
                    location,
                    password: hashedPassword
                }
            ])
            .select('id, name, email, age, location, created_at')
            .single();
        
        if (error) {
            throw error;
        }
        
        // Return success response without password
        res.status(201).json({
            message: 'User registered successfully',
            user: data
        });
        
    } catch (error) {
        console.error('Signup error:', error);
        
        if (error.code === '23505') { // PostgreSQL unique violation
            return res.status(409).json({
                error: 'Email already registered'
            });
        }
        
        res.status(500).json({
            error: 'Internal server error during registration'
        });
    }
};

module.exports = { signup };