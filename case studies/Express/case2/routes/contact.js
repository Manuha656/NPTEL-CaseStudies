const express = require('express');
const router = express.Router();

router.get('/',(req,res)=>{
    const contact = {
        email: "contact@greenfieldcenter.org",
        phone: "+91 98765 43210"
    };
    res.json(contact);
});

module.exports = router;