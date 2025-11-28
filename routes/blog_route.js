const router = require('express').Router();

router.get('/getblogs', (req, res) => {
    res.json({
        message: "Blogs fetched successfully",
        blogs: []
    });
});
router.get('/getoneBlog/', (req, res) => {
    res.json({
        success:true,
        data:{title:"Single Blog"}
    });
});
module.exports = router
