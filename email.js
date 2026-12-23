// The contact address is written "name [at] domain" in the HTML so simple scrapers miss it.
// This turns it into a normal email link.
for (const el of document.querySelectorAll(".email")) {
  const address = el.textContent.replace(" [at] ", "@");
  const link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;
  el.replaceWith(link);
}
