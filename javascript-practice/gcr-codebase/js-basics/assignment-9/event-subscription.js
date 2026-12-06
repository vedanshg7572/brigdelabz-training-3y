// Q6 - Event Subscription Panel
// Managing subscriptions dynamically using .on() and .off()

$(document).ready(function () {
    // helper to insert a temporary success message in the DOM
    function showMessage(text) {
        let msg = $("<div class='success-alert'></div>").text(text);
        $("#msgBox").html(msg);
        setTimeout(function () {
            msg.fadeOut(300, function () { $(this).remove(); });
        }, 2500);
    }

    // 1 & 2. attach click event using .on() for subscribe / unsubscribe toggle
    $("#topicList").on("click", ".toggle-btn", function () {
        let item = $(this).closest(".topic-item");
        let status = item.find(".status");
        let topicName = item.find("span").clone().children().remove().end().text().trim();

        if (status.hasClass("active")) {
            status.removeClass("active").addClass("disabled").text("(Disabled)");
            $(this).text("Subscribe");
            showMessage("Unsubscribed from " + topicName + ". Notifications disabled.");
        } else {
            status.removeClass("disabled").addClass("active").text("(Enabled)");
            $(this).text("Unsubscribe");
            showMessage("Subscribed to " + topicName + ". Notifications enabled.");
        }
    });

    // subscribe all button
    $("#subAllBtn").click(function () {
        $(".topic-item .status").removeClass("disabled").addClass("active").text("(Enabled)");
        $(".topic-item .toggle-btn").text("Unsubscribe");
        showMessage("All notifications enabled!");
    });

    // unsubscribe all button
    $("#unsubAllBtn").click(function () {
        $(".topic-item .status").removeClass("active").addClass("disabled").text("(Disabled)");
        $(".topic-item .toggle-btn").text("Subscribe");
        showMessage("All notifications disabled!");
    });

    // 3. dynamically add new subscription topic and attach .on() event to its button
    $("#addTopicBtn").click(function () {
        let topic = $("#newTopicInput").val().trim();
        if (!topic) return;

        let newItem = $(
            "<li class='topic-item'>" +
                "<span>" + topic + " <small class='status active'>(Enabled)</small></span>" +
                "<div>" +
                    "<button class='toggle-btn sub-btn'>Unsubscribe</button> " +
                    "<button class='remove-btn'>Remove</button>" +
                "</div>" +
            "</li>"
        );

        $("#topicList").append(newItem);
        $("#newTopicInput").val("");
        showMessage("Added new topic: " + topic);
    });

    // 4. remove specific subscription and detach its events using .off()
    $("#topicList").on("click", ".remove-btn", function () {
        let item = $(this).closest(".topic-item");
        let topicName = item.find("span").clone().children().remove().end().text().trim();

        // detach all event handlers on this item before removing it
        item.find("button").off();
        item.remove();
        showMessage("Removed subscription: " + topicName);
    });
});
