// Q8 - Dynamic Blog Posts
// Using .append(), .prepend(), .remove(), .before(), .after() for blog management

$(document).ready(function () {
    // 1. append a new post at the end of the list
    $("#addPostBtn").click(function () {
        let title = $("#postTitleInput").val().trim() || "Untitled New Post";
        let postHtml = "<article class='post'><h3>" + title + "</h3><p>Newly added blog post content.</p></article>";
        $("#postList").append(postHtml);
        $("#postTitleInput").val("");
    });

    // 2. prepend a featured post at the top of the list
    $("#prependBtn").click(function () {
        let title = $("#postTitleInput").val().trim() || "Featured Developer Guide";
        let featuredHtml = "<article class='post'><span class='featured-label'>FEATURED</span><h3>" + title + "</h3><p>Pinned at the top for all readers.</p></article>";
        $("#postList").prepend(featuredHtml);
        $("#postTitleInput").val("");
    });

    // 3. remove the last post from the list
    $("#removeLastBtn").click(function () {
        $("#postList .post").last().remove();
    });

    // 4. add tags to posts using .before() and .after()
    let tagsAdded = false;
    $("#addTagsBtn").click(function () {
        if (tagsAdded) return;
        $("#postList .post h3").each(function () {
            $(this).before("<span class='tag-badge'>#WebDev</span>");
            $(this).after("<span class='tag-badge'>#Tutorial</span>");
        });
        tagsAdded = true;
    });

    // 5. dynamically highlight posts containing a specific keyword
    $("#highlightBtn").click(function () {
        let keyword = $("#keywordInput").val().toLowerCase().trim();
        $(".post").removeClass("keyword-highlight");

        if (!keyword) return;

        $(".post").each(function () {
            if ($(this).text().toLowerCase().indexOf(keyword) !== -1) {
                $(this).addClass("keyword-highlight");
            }
        });
    });
});
