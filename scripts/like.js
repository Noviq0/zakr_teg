document.querySelectorAll('.card__actions').forEach((actions) => {
  const heart = actions.querySelector('.like-icon');
  const iconButton = actions.querySelector('.card__icon-button');
  const likeButton = actions.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');
  let labelTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(labelTimer);
    labelTimer = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
