const router = require('express').Router();

router.get('/getblogs', (req, res) => {
    res.json({
        message: "Blogs fetched successfully",
        blogs: []
    });
});
router.get('/getoneBlog/', (req, res) => {
    res.send({
        success:true,
        data:{title:"Single Blog"}
    });
});
module.exports = router
